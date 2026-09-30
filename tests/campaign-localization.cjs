const assert = require('node:assert/strict')
const fs = require('fs')
const ts = require('typescript')
const vm = require('vm')
const modules = {}
for (const name of ['campaign-translations', 'campaign-localization']) {
  const exports = {}
  const code = ts.transpileModule(fs.readFileSync(`lib/${name}.ts`, 'utf8'), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020
    }
  }).outputText
  vm.runInNewContext(code, {
    exports,
    require: name => modules[name.replace('./', '')]
  })
  modules[name] = exports
}
const {
  getCampaignPresentation: present,
  getCartProjectTitle: cartTitle,
  getCartTitles
} = modules['campaign-localization']
for (const slug of [
  'qurbani',
  'health-medical-assistance',
  'youth-empowerment',
  'sadaka-jariya',
  'in-kind-donations',
  'eid-program',
  'volunteer-enagegement',
  'zakat-fund',
  'food-security',
  'education-program',
  'orphan-sponsorship'
]) {
  const p = {
    slug,
    title: 'English title',
    brief_description: 'English summary',
    title_ar: ' ',
    brief_description_ar: null
  }
  const ar = present(p, 'ar')
  assert.match(ar.title, /[\u0600-\u06ff]/)
  assert.match(ar.brief, /[\u0600-\u06ff]/)
  assert.equal(present(p, 'en').title, 'English title')
  assert.equal(
    cartTitle({ projectSlug: slug, projectTitle: 'Old English title' }, 'ar'),
    ar.title
  )
  assert.match(
    cartTitle({ projectSlug: slug, projectTitle: ar.title }, 'en'),
    /[a-z]/i
  )
}
const override = {
  slug: 'qurbani',
  title: 'Custom English title',
  title_ar: 'عنوان مخصص',
  brief_description_ar: 'وصف مخصص'
}
assert.equal(present(override, 'ar').title, 'عنوان مخصص')
assert.equal(present(override, 'ar').brief, 'وصف مخصص')
const newCart = {
  projectSlug: 'qurbani',
  projectTitle: override.title,
  ...getCartTitles(override)
}
assert.equal(cartTitle(newCart, 'ar'), 'عنوان مخصص')
assert.equal(cartTitle(newCart, 'en'), 'Custom English title')
console.log(
  'PASS: all 11 campaigns, empty translations, CMS overrides and old/new basket language switching.'
)
