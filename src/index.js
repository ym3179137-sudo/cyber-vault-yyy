const RammerheadProxy = require('./classes/RammerheadProxy');
const RammerheadLogging = require('./classes/RammerheadLogging');
const RammerheadSession = require('./classes/RammerheadSession');
const RammerheadSessionAbstractStore = require('./classes/RammerheadSessionAbstractStore');
const RammerheadSessionFileCache = require('./classes/RammerheadSessionFileCache');
const generateId = require('./util/generateId');
const addStaticFilesToProxy = require('./util/addStaticDirToProxy');
const RammerheadSessionMemoryStore = require('./classes/RammerheadSessionMemoryStore');
const StrShuffler = require('./util/StrShuffler');
const URLPath = require('./util/URLPath');
const RammerheadJSAbstractCache = require('./classes/RammerheadJSAbstractCache.js');
const RammerheadJSFileCache = require('./classes/RammerheadJSFileCache.js');
const RammerheadJSMemCache = require('./classes/RammerheadJSMemCache.js');
const RammerheadCloudflareGenericSolver = require("./classes/RammerheadCloudflareGenericSolver.js");
const RammerheadCloudflare2Captcha = require("./classes/RammerheadCloudflare2Captcha.js");
const RammerheadCloudflareCapSolver = require("./classes/RammerheadCloudflareCapSolver.js");
const applyCookieSyncLetters = require('./util/applyCookieSyncLetters');

module.exports = {
    RammerheadProxy,
    RammerheadLogging,
    RammerheadSession,
    RammerheadSessionAbstractStore,
    RammerheadSessionMemoryStore,
    RammerheadSessionFileCache,
    RammerheadJSAbstractCache,
    RammerheadJSFileCache,
    RammerheadJSMemCache,
    RammerheadCloudflareGenericSolver,
    RammerheadCloudflare2Captcha,
    RammerheadCloudflareCapSolver,
    StrShuffler,
    generateId,
    addStaticFilesToProxy,
    applyCookieSyncLetters,
    URLPath
};
// Inject custom script into every proxied HTML page
proxy.on('response', (ctx) => {
    if (ctx.contentType && ctx.contentType.includes('text/html')) {
        // Check if <head> exists, and inject right after it
        if (ctx.body && ctx.body.includes('<head>')) {
            ctx.body = ctx.body.replace('<head>', '<head><script src="/cybervault-inject.js"></script>');
        }
    }
});