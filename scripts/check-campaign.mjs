// Local-only check. Node 22.18+ supports these erasable TypeScript imports.
import assert from 'node:assert/strict';
import { publicTestimonials, testimonialIdsFor } from '../lib/testimonials.ts';
import sharp from 'sharp';
import { optimizeImage } from '../lib/optimized-image.ts';
import { randomUUID } from 'node:crypto';
import { test } from 'node:test';
import { parseBooking, studentRecord } from '../lib/booking.ts';
import { checkRateLimit, isAllowedOrigin } from '../lib/rate-limit.ts';
import { isTraffic, readTraffic, reportPlan } from '../lib/traffic.ts';
import { calculatePackageDisplay, parsePrice, resolveTuition } from '../lib/pricing.ts';
import { findCountryByValue, suggestTimezone, syncWhatsappWithCountryDial, internationalPhone, validPhone } from '../lib/countries.ts';
import { fireAssessmentFormConversionOnThankYou, markAssessmentFormSubmitted } from '../lib/gtag.ts';
import { shortName, labels, planName, formatDate, schedulingNote } from '../lib/portal.ts';

const direct = {
  firstName: 'Test', lastName: 'Applicant', email: 'example@example.test',
  age: '11', course: 'fiqh', country: 'Egypt', whatsapp: '+12025550123',
};
const wizard = {
  studentName: 'Test Applicant', studentEmail: direct.email,
  studentAge: 'adult', program: 'arabic', timezone: 'Africa/Cairo',
  genderPreference: 'any', studentGoals: 'Learn to read Arabic', courseTitle: 'Arabic',
  frequency: '2x', duration: '45min', whatsapp: direct.whatsapp, planId: 'optimal',
};

test('Direct forms preserve the selected subject and keep phone out of goals', () => {
  const row = studentRecord(parseBooking(direct), null);
  assert.equal(row.program, 'islamic');
  assert.equal(row.subscription_plan, 'none');
  assert.equal(row.age_group, 'child');
  assert.equal(row.phone, direct.whatsapp);
  assert.equal(row.goals.includes(row.phone), false);
  assert.ok(row.goals.includes('fiqh'));
});
test('Wizard keeps the requested plan and controls status on the server', () => {
  const row = studentRecord(parseBooking({ ...wizard, status: 'active' }), null);
  assert.equal(row.subscription_plan, 'standard');
  assert.equal(labels('en').plan[planName(row.subscription_plan)], 'Optimal');
  assert.equal(row.status, 'pending');
  assert.equal(row.subscription_status, 'pending');
  assert.ok(row.goals.includes(wizard.courseTitle));
});
test('Every booking tier fits the students check constraint and keeps billing out of the plan', () => {
  const plans = {'1x':'starter', '2x':'standard', '3x':'intensive'};
  for (const [frequency, expected] of Object.entries(plans)) {
    for (const duration of ['30min','45min','60min']) {
      const key = randomUUID();
      const ids = new Set();
      for (const billingCycle of ['monthly','quarterly']) {
        const input = parseBooking({...wizard, frequency, duration, billingCycle});
        const row = studentRecord(input, key, '$44/mo ($5.50/class)');
        assert.equal(row.subscription_plan, expected);
        assert.equal(schedulingNote(row.goals).billing[1], billingCycle);
        ids.add(row.id);
      }
      assert.equal(ids.size, 2);
    }
  }
});
test('Only retries with the same request key and payload have the same primary key', () => {
  const key = randomUUID();
  const data = parseBooking(wizard);
  const row = studentRecord(data, key);
  assert.equal(row.id, studentRecord(data, key).id);
  assert.notEqual(row.id, studentRecord({ ...data, studentName: 'Another Student' }, key).id);
  assert.notEqual(row.id, studentRecord(data, randomUUID()).id);
  assert.throws(() => studentRecord(data, 'invalid'));
});
test('Rejects malformed and oversized inputs', () => {
  for (const bad of [null, {}, { ...direct, age: 'abc' }, { ...wizard, whatsapp: {} },
    { ...wizard, studentEmail: 'invalid' }, { ...wizard, studentGoals: 'a'.repeat(3000) }]) {
    assert.throws(() => parseBooking(bad));
  }
});
test('Public forms reject unrelated origins and limit repeated submissions', () => {
  assert.equal(isAllowedOrigin(new Request('https://islamtebyan.com', { headers: { origin: 'https://other.vercel.app' } })), false);
  const key = randomUUID();
  assert.equal(checkRateLimit(key, 1).allowed, true);
  assert.equal(checkRateLimit(key, 1).allowed, false);
  assert.equal(checkRateLimit(key + '2', 1).allowed, true);
});
test('Names in lists are shortened before rendering', () => {
  assert.equal(shortName('مريم أحمد محمود'), 'مريم م.');
  assert.equal(shortName('Test Applicant'), 'Test A.');
});

test('The media pipeline produces bounded WebP files without embedded camera metadata', async () => {
  const source = await sharp({create:{width:2400,height:1200,channels:3,background:'#13263f'}})
    .withMetadata({orientation:6}).jpeg().toBuffer();
  const webp = await optimizeImage(new File([source], 'test.jpg', {type:'image/jpeg'}));
  const meta = await sharp(webp).metadata();
  assert.equal(meta.format, 'webp');
  assert.equal(meta.height, 1920);
  assert.equal(meta.width, 960);
  assert.equal(meta.exif, undefined);
  assert.ok(webp.length <= 100 * 1024);
});

test('Unsupported and oversized images are rejected before writing storage', async () => {
  await assert.rejects(optimizeImage(new File(['<svg xmlns="http://www.w3.org/2000/svg" width="2" height="1"/>'], 'test.png', {type:'image/png'})));
  await assert.rejects(optimizeImage(new File([new Uint8Array(4 * 1024 * 1024 + 1)], 'large.jpg')), /Image size/);
});

test('Student reviews respect the selected list and omit hidden and anonymous details', () => {
  const stored = {
    testimonials_active_ids: '2,3', testimonial1_quote: 'Excluded',
    testimonial2_quote: 'Approved', testimonial2_name: ' ', testimonial2_role: 'Private',
    testimonial3_name: 'Missing quote',
  };
  assert.deepEqual(testimonialIdsFor('2,3'), [2, 3]);
  assert.deepEqual(publicTestimonials(key => stored[key]), [{ quote: 'Approved' }]);
  assert.deepEqual(publicTestimonials(() => undefined), []);
  stored.testimonials_active_ids = 'none';
  assert.deepEqual(publicTestimonials(key => stored[key]), []);
});

const instant = new Date('2026-01-01T03:00:00Z');
const reportRow = (labels, ...metrics) => ({
  dimensionValues: labels.map(value => ({value})),
  metricValues: metrics.map(value => ({value: String(value)})),
});

test('analytics rejects legacy, incomplete and malformed responses without rendering them', () => {
  const response = readTraffic('week', instant, [{},{},{},{}]);
  assert.equal(isTraffic(response, 'week'), true);
  for (const invalid of [undefined, null, {days:[], totals:[1,2,3]}, { ...response, points: undefined },
    {...response, sources: [null]}, {...response, totals: []}, {...response, campaigns: [{}]},
    {...response, updated:'invalid'}, {...response, points: Array(7).fill(null)}]) {
    assert.equal(isTraffic(invalid, 'week'), false);
  }
  assert.equal(isTraffic(response,'month'),false);
  assert.throws(() => readTraffic('week',instant,[]));
});

test('compares GA4 ranges across New Year and uses unique visitor totals from GA4', () => {
  const data = readTraffic('week',instant,[
    {rows:[reportRow(['previous'],234), reportRow(['current'],432,630,1280)]},
    {rows:[reportRow(['20251226','current'],152),reportRow(['20251219','previous'],123)]},
    {},{},
  ]);
  assert.equal(data.totals.activeUsers,432);
  assert.equal(data.before.activeUsers,234);
  assert.equal(data.points[0].previous.activeUsers,123);
  assert.equal(data.points[0].current.activeUsers,152);
  assert.equal(data.points[6].name,'2026-01-01');
  assert.equal(data.points[1].current.activeUsers,0);
  assert.equal(data.campaigns,null);
  assert.equal(isTraffic(data,'week'),true);
  assert.doesNotMatch(formatDate(data.updated,'ar',true), /[٠-٩]/);
});

test('hourly and monthly comparisons respect local time and complete months', () => {
  const core = [{},{metadata:{timeZone:'Africa/Cairo'}},{},{}];
  const today = readTraffic('today',instant,core);
  assert.equal(today.points.filter(p=>!p.future).length,6);
  assert.equal(today.points[2].name,'02');
  assert.equal(reportPlan('month','2026-01-01').previous.startDate,'59daysAgo');
  const semester = readTraffic('semester',instant,core);
  assert.equal(semester.points[0].name,'2025-07');
  assert.equal(semester.points[5].previousName,'2025-06');
  assert.equal(reportPlan('semester','2024-03-01').current.endDate,'2024-02-29');
});

test('removes private labels, internal pages, and non-campaign traffic from breakdowns', () => {
  const data = readTraffic('week',instant,[{},{},{},{rows:[reportRow(['person@example.test'],7)]}],[
    {},{rows:[reportRow(['/ar/portal/login'],30),reportRow(['/ar/book?contact=123456789'],12)]},
    {rows:[reportRow(['(organic)','google'],55),reportRow(['Winter','search / cpc'],13,0.48,2)]}
  ]);
  assert.deepEqual(data.pages,[{name:'/ar/book',count:12}]);
  assert.deepEqual(data.campaigns,[{name:'Winter',source:'search / cpc',count:13,rate:.48,events:2}]);
  assert.equal(data.sources[0].name,'—');
});

test('USD prices match across locales, durations, monthly and discounted quarterly plans', () => {
  const tuition = resolveTuition({pricing_plan2_price_45:{fr:'50',en:'46.80',ar:'52'}});
  const quote = {tuition, duration:'45',pkgId:'optimal',billingCycle:'monthly',equivalentLabel:'',perMonthLabel:'',saveLabel:''};
  assert.equal(calculatePackageDisplay(quote).amount,'$46.80');
  assert.equal(calculatePackageDisplay({...quote,billingCycle:'quarterly'}).amount,'$126.36');
  assert.equal(calculatePackageDisplay({...quote, tuition:resolveTuition({})}).amount,'$44');
  assert.deepEqual(resolveTuition({})['30'], {starter:16,optimal:32,intensive:48});
  assert.deepEqual(resolveTuition({})['60'], {starter:28,optimal:56,intensive:84});
  assert.equal(parsePrice('٢٢٫٥٠'),22.5);
  for (const value of ['0','-12','10abc', '1.00001','',null]) assert.equal(parsePrice(value), undefined);
});

test('country, dial code and time zone follow a manual country change', () => {
  const ca = findCountryByValue('CA');
  const us = findCountryByValue('US');
  assert.equal(suggestTimezone(ca,'Africa/Cairo','America/Vancouver'),'America/Vancouver');
  assert.equal(suggestTimezone(ca,'Africa/Cairo','Africa/Cairo'),'America/Toronto');
  assert.equal(suggestTimezone(us,'America/Phoenix','America/New_York'),'America/Phoenix');
  assert.equal(syncWhatsappWithCountryDial('+20 ', '+20', ca.dial),'+1 ');
  assert.equal(internationalPhone('+1 (202) 555-0123', ca),'+12025550123');
  assert.equal(internationalPhone('2025550123', us),'+12025550123');
  assert.equal(internationalPhone('٠١٠ ١٢٣٤ ٥٦٧٨',findCountryByValue('EG')),'+201012345678');
  assert.equal(validPhone('+1 '),false);
  assert.equal(validPhone('+112025550123'),false);
  assert.equal(validPhone('+12025550123'),true);
  assert.equal(studentRecord(parseBooking({...direct,timezone:'America/Vancouver'}),null).timezone, 'America/Vancouver');
});

test('the preferred local time reaches student details and the submitted quote is ignored', () => {
  const key = randomUUID();
  const data = parseBooking({...wizard, preferredTime:'evening',timezone:'America/Vancouver', billingCycle:'monthly',planId:'starter',studyPrice:'$1'});
  const row = studentRecord(data,key,'$44/mo ($5.50/class)');
  assert.equal(row.subscription_plan,'standard');
  assert.equal(schedulingNote(row.goals).billing[2], '$44/mo ($5.50/class)');
  assert.equal(studentRecord(data,key,'$54/mo ($6.75/class)').id,row.id);
  assert.equal(schedulingNote(row.goals).preference,'evening');
  assert.ok(schedulingNote(row.goals).notes.includes(wizard.studentGoals));
  assert.deepEqual(schedulingNote('Old notes'),{billing:undefined,preference:undefined,notes:'Old notes'});
  assert.throws(()=>parseBooking({...wizard,preferredTime:'incorrect'}));
  assert.throws(()=>parseBooking({...wizard,timezone:'Wrong/Zone'}));
});

test('thank-you tracking waits for the tag and consumes a confirmed request once', () => {
  const events = [];
  const store = new Map();
  const prior = globalThis.window;
  globalThis.window = {sessionStorage:{
    setItem:(key, val)=>store.set(key,val),getItem:key=>store.get(key) ?? null, removeItem:key=>store.delete(key),
  }};
  try {
    assert.equal(fireAssessmentFormConversionOnThankYou(),false);
    markAssessmentFormSubmitted({source:'book_page',track:'quran'});
    assert.equal(fireAssessmentFormConversionOnThankYou(),false);
    globalThis.window.gtag=(...args)=>events.push(args);
    assert.equal(fireAssessmentFormConversionOnThankYou(),true);
    assert.equal(fireAssessmentFormConversionOnThankYou(),false);
    assert.deepEqual(events.map(([,name])=>name),['free_trial_lead','conversion']);
    assert.ok(events[1][2].transaction_id);
  } finally {
    if(prior === undefined) delete globalThis.window;
    else globalThis.window = prior;
  }
});
