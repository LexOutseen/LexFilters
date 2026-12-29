export const keys=['core','privacy','annoyances','unbreak']
export function compile(files){
const seen=new Set(), types=['script','image','stylesheet','font','object','xmlhttprequest','ping','csp_report','media','websocket','sub_frame','other']
const valid=h=>h.length<=253 && /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(h)

const result={}
for(const [i,key] of keys.entries()){
 const text=files[key]
 if(typeof text!=='string'||text.length>200000)throw Error('Invalid '+key)
 const domains=[],rules=[],start=800000+i*10000
 const selectors={slot:[],sponsor:[],sites:[]}
 for(const [n,raw] of text.split('\n').entries()){
  const line=raw.trim()
  if(!line||line.startsWith('!')&&!line.startsWith('!#site'))continue
  const fail=reason=>{throw Error(key+'.txt line '+(n+1)+' '+reason+' '+line)}
  if(seen.has(line))fail('duplicate')
  seen.add(line)
  if(line.startsWith('!#site')){
    const match=/^!#site ([a-z0-9.-]+) (slot|popup|network) (.+)$/.exec(line)
    if(key!=='core'||!match||!valid(match[1]))fail('invalid site rule')
    const [,site,kind,value]=match
    if(kind==='network'){
      if(!valid(value))fail('invalid network target')
      rules.push({id:start+rules.length,priority:4,action:{type:'block'},condition:{
        initiatorDomains:[site],requestDomains:[value],resourceTypes:['script','sub_frame','xmlhttprequest','ping']
      }})
    }else{
      const marker=/^(?:aside)?\.[a-zA-Z0-9_-]+$|^\[id\^="[a-zA-Z0-9_-]{6,}"\]$/
      const popup=/^\[role="dialog"\]\[aria-label="[a-zA-Z0-9 -]+" i\]$/
      if(!(kind==='popup'?popup:marker).test(value)||value.length>100||selectors.sites.length>=200)fail('invalid site selector')
      selectors.sites.push({site,kind,value})
    }
    continue
  }
  if(key==='unbreak' && line==='simpmusic.org##+js(prevent-xhr, adsbygoogle)')continue
  const css=/^##(slot|sponsor) (.+)$/.exec(line)
  if(css && key==='core'){
    if(!/^(?:\.[a-zA-Z0-9_-]+|(?:ins)?\[(?:data-[a-z-]+|aria-label)(?:=["'][a-zA-Z0-9_-]+["'](?: i)?)?\])$/.test(css[2]) || css[2].length>96 || selectors[css[1]].length>=80)fail('invalid selector')
    selectors[css[1]].push(css[2])
    continue
  }
  const m=/^(@@)?\|\|([a-z0-9.-]+)(\/[a-zA-Z0-9_./-]+)?\^(?:\$([a-z_,]+),domain=([a-z0-9.-]+))?$/.exec(line)
  if(!m||!valid(m[2])||!!m[1]!==!!m[4]||!!m[1]!== (key==='unbreak'))fail('invalid rule')
  const [,exception,host,asset,resources,site]=m
  if(!asset&&!exception){domains.push(host);continue}
  const resourceTypes=resources?.split(',')||types
  if(exception&&(!valid(site)||resourceTypes.some(t=>!types.includes(t))||new Set(resourceTypes).size!==resourceTypes.length))fail('invalid scope')
  const condition={urlFilter:'||'+host+(asset||'')+'^',resourceTypes}
  if(site)condition.initiatorDomains=[site]
  rules.push({id:start+rules.length,priority:exception?2:1,action:{type:exception?'allow':'block'},condition})
 }
 if(domains.length)rules.push({id:start+rules.length,priority:1,action:{type:'block'},condition:{requestDomains:domains.sort(),resourceTypes:types}})
 if(!rules.length||rules.length>=10000||domains.length>1000)throw Error('Invalid list size '+key)

 if(rules.length>1000)throw Error('Too many rules')
 if(key==='core'&&(!selectors.slot.length||!selectors.sponsor.length))throw Error('Missing selectors')
 result['lexveil-'+key]={rules,domains,selectors,start}
}
return result
}
