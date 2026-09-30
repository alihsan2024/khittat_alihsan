const fs = require('fs'),
  ts = require(process.cwd() + '/node_modules/typescript'),
  vm = require('vm'),
  assert = require('node:assert/strict')
const code = ts.transpileModule(
  fs.readFileSync('src/maintenance-session.ts', 'utf8'),
  {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022
    }
  }
).outputText
const context = {
  exports: {},
  require: () => ({ MAINTENANCE_BYPASS_MAX_AGE: 604800 }),
  crypto: require('node:crypto').webcrypto,
  TextEncoder,
  Uint8Array,
  Date,
  process: { env: { MAINTENANCE_PASSWORD: 'test-secret' } }
}
vm.runInNewContext(code, context)
;(async () => {
  const now = Date.now(),
    { createMaintenanceSession: create, verifyMaintenanceSession: verify } =
      context.exports
  const token = await create(now)
  assert.equal(await verify(token, now), true)
  assert.equal(await verify(token, now + 604801000), false)
  assert.equal(await verify(token.slice(0, -2) + 'ff', now), false)
  assert.equal(await verify('test-secret', now), false)
  context.process.env.MAINTENANCE_PASSWORD = 'rotated'
  assert.equal(await verify(token, now), false)
  console.log(
    'Session checks passed: valid, expiry, tampering, raw secret rejection, password rotation.'
  )
})().catch(e => {
  console.error(e)
  process.exit(1)
})
