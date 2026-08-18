import { describe, expect, test } from 'vitest'
import { transformChunk } from '../src/core/transform'

describe('transform', () => {
  const options = { publicPath: 'window.__dynamic_base__', assetsDir: 'assets', base: '/__dynamic_base__/', legacy: false, transformIndexHtml: false }
  
  test('transformChunk-html-in-js',  async () => {
    const code = `i = d('<div class="container-pc"><div class="bg"><img src="/__dynamic_base__/assets/asd.10e5228f.png" alt="" class="ignore-logo"><div class="ignore-title"></div><div class="ignore-sub-title"></div></div></div>;',1)`
    const result = await transformChunk(code, options)
    expect(result).toEqual(`i = d('<div class="container-pc"><div class="bg"><img src="'+window.__dynamic_base__+'/assets/asd.10e5228f.png" alt="" class="ignore-logo"><div class="ignore-title"></div><div class="ignore-sub-title"></div></div></div>;',1)`)
  })

  test('transformChunk-es-doublequote',  async () => {
    const code = `var ji=n("d", "/__dynamic_base__/assets/logo.03d6d6da.png")`
    const result = await transformChunk(code, options)
    expect(result).toEqual(`var ji=n("d", window.__dynamic_base__+"/assets/logo.03d6d6da.png")`)
  })

  test('transformChunk-css-in-js',  async () => {
    const code = `c.innerHTML="a[data-v-b4cdb4a4]{color:#42b983}label[data-v-b4cdb4a4]{margin:0 .5em;font-weight:700}code[data-v-b4cdb4a4]{background-color:#eee;padding:2px 4px;border-radius:4px;color:#304455}.base{width:100px;height:100px;background-image:url(/__dynamic_base__/assets/logo.03d6d6da.png)}#app{font-family:Avenir,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-align:center;color:#2c3e50;margin-top:60px}"`
    const result = await transformChunk(code, options)
    expect(result).toEqual(`c.innerHTML="a[data-v-b4cdb4a4]{color:#42b983}label[data-v-b4cdb4a4]{margin:0 .5em;font-weight:700}code[data-v-b4cdb4a4]{background-color:#eee;padding:2px 4px;border-radius:4px;color:#304455}.base{width:100px;height:100px;background-image:url("+window.__dynamic_base__+"/assets/logo.03d6d6da.png)}#app{font-family:Avenir,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-align:center;color:#2c3e50;margin-top:60px}"`)
  })

  test('transformChunk-add-variable', async () => {
    const code = `var Mo=function(e){ return '/__dynamic_base__/'+e;}`;
    const result = await transformChunk(code, options);
    expect(result).toEqual(`var Mo=function(e){ return window.__dynamic_base__+'/'+e;}`);
  })

  test('transformChunk-no-string', async () => {
    const code = `var Mo=function(){ return '/__dynamic_base__/';}`;
    const result = await transformChunk(code, options);
    expect(result).toEqual(`var Mo=function(){ return window.__dynamic_base__+'/';}`);
  })

  test('transformChunk-multiple-within-string', async () => {
    const code = `var reportError=function(e){return "Couldn't find /__dynamic_base__/assets/some.file or /__dynamic_base__/assets/some_other.file";}`;
    const result = await transformChunk(code, options);
    expect(result).toEqual(`var reportError=function(e){return "Couldn't find "+window.__dynamic_base__+"/assets/some.file or "+window.__dynamic_base__+"/assets/some_other.file";}`);
  })

  test('transformChunk-template-literal', async () => {
    const code = 'var foo=function(part1,part2){return \`${part1}/__dynamic_base__/test/${part2}\`;}';
    const result = await transformChunk(code, options);
    expect(result).toEqual('var foo=function(part1,part2){return \`$\{part1}${window.__dynamic_base__}/test/${part2}\`;}');
  })

  test('transformChunk-template-literal-with-multiple-elements', async () => {
    const code = "var reportError=function(e){return \`Couldn't find /__dynamic_base__/assets/${filename1} or /__dynamic_base__/assets/${filename2}\`;}";
    const result = await transformChunk(code, options);
    expect(result).toEqual("var reportError=function(e){return `Couldn't find ${window.__dynamic_base__}/assets/${filename1} or ${window.__dynamic_base__}/assets/${filename2}`;}");
  })

  test('transformChunk-mixed-strings-and-templates', async () => {
    const code = "const someString = \"Hello World!\"; const someTemplate = \`${Math.random()} is a random number.\`; const myPath = `/${someVar}/__dynamic_base__/image.png`; const strPath = '/assets/__dynamic_base__/image2.png';";
    const result = await transformChunk(code, options);
    expect(result).toEqual("const someString = \"Hello World!\"; const someTemplate = \`${Math.random()} is a random number.\`; const myPath = `/${someVar}${window.__dynamic_base__}/image.png`; const strPath = '/assets'+window.__dynamic_base__+'/image2.png';")
  })

  test('transformChunk-vite8-template-asset-url', async () => {
    const code = "const iconUrl = `/__dynamic_base__/assets/icon.svg`"
    const result = await transformChunk(code, options)
    expect(result).toEqual("const iconUrl = `${window.__dynamic_base__}/assets/icon.svg`")
  })

  test('transformChunk-leading-comment', async () => {
    const code = `//#region vite/preload-helper.js
  var scriptRel = "modulepreload";
  var assetsURL = function(dep) {
        return "/__dynamic_base__/" + dep;
  };`
    const result = await transformChunk(code, options)
    expect(result).toEqual(`//#region vite/preload-helper.js
  var scriptRel = "modulepreload";
  var assetsURL = function(dep) {
        return window.__dynamic_base__+"/" + dep;
  };`)
  })
})
