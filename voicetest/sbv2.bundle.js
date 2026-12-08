var ow="ab847217c833593c3aec9875b9bfa6ff9789dc29",aw="https://huggingface.co/datasets/hdae/yomi-dict/resolve/{revision}/naist-jdic.jtd.gz",sw="hdae/yomi-dict";var wi=e=>(e=e-(e>>>1&1431655765),e=(e&858993459)+(e>>>2&858993459),e=e+(e>>>4)&252645135,e*16843009>>>24);var ki=class{words;bitLength;blockRank1;totalOnes;constructor(t,n){if(n>t.length*32)throw new Error(`bitLength ${n} \u304C words \u306E\u5BB9\u91CF\u3092\u8D85\u3048\u3066\u3044\u308B`);let r=n&31;if(r!==0&&n>0&&t[n-1>>>5]>>>r)throw new Error("\u30D3\u30C3\u30C8\u9577\u3092\u8D85\u3048\u305F\u4F4D\u7F6E\u306B 1 \u304C\u7ACB\u3063\u3066\u3044\u308B\uFF08\u66F8\u304D\u624B\u306E\u30D0\u30B0\uFF09");this.words=t,this.bitLength=n;let o=Math.ceil(t.length/8)+1;this.blockRank1=new Uint32Array(o);let a=0;for(let s=0;s*8<t.length;s++){this.blockRank1[s]=a;let i=Math.min((s+1)*8,t.length);for(let d=s*8;d<i;d++)a+=wi(t[d])}this.blockRank1[this.blockRank1.length-1]=a,this.totalOnes=a}get(t){return(this.words[t>>>5]>>>(t&31)&1)===1}rank1(t){if(t<=0)return 0;if(t>=this.bitLength)return this.totalOnes;let n=t>>>5,r=n/8|0,o=this.blockRank1[r];for(let s=r*8;s<n;s++)o+=wi(this.words[s]);let a=t&31;return a!==0&&(o+=wi(this.words[n]&(1<<a)-1)),o}rank0(t){let n=Math.min(Math.max(t,0),this.bitLength);return n-this.rank1(n)}get ones(){return this.totalOnes}select1(t){if(t<=0||t>this.totalOnes)return-1;let n=0,r=this.blockRank1.length-1;for(;n+1<r;){let a=n+r>>>1;this.blockRank1[a]<t?n=a:r=a}let o=t-this.blockRank1[n];for(let a=n*8;a<this.words.length;a++){let s=wi(this.words[a]);if(o>s){o-=s;continue}return a*32+iw(this.words[a],o)}return-1}select0(t){if(t<=0||t>this.bitLength-this.totalOnes)return-1;let n=0,r=this.blockRank1.length-1;for(;n+1<r;){let a=n+r>>>1;a*8*32-this.blockRank1[a]<t?n=a:r=a}let o=t-(n*8*32-this.blockRank1[n]);for(let a=n*8;a<this.words.length;a++){let s=32-wi(this.words[a]);if(o>s){o-=s;continue}return a*32+iw(~this.words[a]>>>0,o)}return-1}},iw=(e,t)=>{let n=e;for(let r=1;r<t;r++)n&=n-1;return 31-Math.clz32(n&-n)};var kl=class{nodeCount;surfaceCount;lbs;labels;terminal;constructor(t,n,r,o,a){if(n.length!==o)throw new Error(`labels \u9577 ${n.length} != nodeCount ${o}`);if(r.ones!==a)throw new Error(`terminal \u306E 1 \u306E\u6570 ${r.ones} != surfaceCount ${a}`);this.lbs=t,this.labels=n,this.terminal=r,this.nodeCount=o,this.surfaceCount=a}blockStart(t){return t===0?0:this.lbs.select0(t)+1}child(t,n){let r=this.blockStart(t),a=this.lbs.select0(t+1)-r;if(a<=0)return-1;let s=this.lbs.rank1(r)+1,i=0,d=a-1;for(;i<=d;){let c=i+d>>>1,l=this.labels[s+c];if(l===n)return s+c;l<n?i=c+1:d=c-1}return-1}surfaceIdAt(t){return this.terminal.get(t)?this.terminal.rank1(t+1)-1:-1}commonPrefixSearch(t,n,r){let o=0;for(let a=n;a<t.length;a++){if(o=this.child(o,t.charCodeAt(a)),o<0)return;let s=this.surfaceIdAt(o);s>=0&&r(s,a+1)}}exactMatch(t){let n=0;for(let r=0;r<t.length;r++)if(n=this.child(n,t.charCodeAt(r)),n<0)return-1;return this.surfaceIdAt(n)}};var NP=e=>{if(e.length!==4)throw new Error(`4cc \u306F4\u6587\u5B57: ${e}`);return(e.charCodeAt(0)|e.charCodeAt(1)<<8|e.charCodeAt(2)<<16|e.charCodeAt(3)<<24)>>>0},dw=NP("JTD1"),jf=1,$l=16,zf=16,qf=8;var es=class{buffer;sections;constructor(t){this.buffer=t;let n=new DataView(t);if(t.byteLength<$l)throw new Error("JTD1: \u30D8\u30C3\u30C0\u304C\u77ED\u3059\u304E\u308B");if(n.getUint32(0,!0)!==dw)throw new Error("JTD1: magic \u4E0D\u4E00\u81F4");let r=n.getUint32(4,!0);if(r!==jf)throw new Error(`JTD1: formatVersion ${r} \u306F\u975E\u5BFE\u5FDC\uFF08\u671F\u5F85: ${jf}\uFF09`);let o=n.getUint32(8,!0);if($l+o*zf>t.byteLength)throw new Error(`JTD1: sectionCount ${o} \u304C\u30D5\u30A1\u30A4\u30EB\u30B5\u30A4\u30BA\u306B\u5BFE\u3057\u3066\u904E\u5927`);this.sections=new Map;for(let a=0;a<o;a++){let s=$l+a*zf,i=String.fromCharCode(n.getUint8(s),n.getUint8(s+1),n.getUint8(s+2),n.getUint8(s+3)),d=n.getUint32(s+4,!0),c=n.getUint32(s+8,!0),l=n.getUint32(s+12,!0);if(c%qf!==0)throw new Error(`JTD1: \u30BB\u30AF\u30B7\u30E7\u30F3 ${i} \u304C ${qf}B \u5883\u754C\u306B\u306A\u3044`);if(c+l>t.byteLength)throw new Error(`JTD1: \u30BB\u30AF\u30B7\u30E7\u30F3 ${i} \u304C\u30D5\u30A1\u30A4\u30EB\u672B\u5C3E\u3092\u8D85\u3048\u308B`);this.sections.set(i,{encoding:d,offset:c,length:l})}}section(t){let n=this.sections.get(t);if(!n)throw new Error(`JTD1: \u30BB\u30AF\u30B7\u30E7\u30F3 ${t} \u304C\u5B58\u5728\u3057\u306A\u3044`);return n}has(t){return this.sections.has(t)}};var GP={u32:4,u16:2,i16:2,u8:1},MP=(e,t)=>{for(let o of e.header)if(!(o in t))throw new Error(`\u30B9\u30AB\u30E9 ${o} \u304C\u672A\u6307\u5B9A`);let n=e.header.length*4,r=[];for(let o of e.arrays){let a=GP[o.type];n=Math.ceil(n/a)*a;let s=o.length(t);if(!Number.isInteger(s)||s<0)throw new Error(`\u914D\u5217 ${o.name} \u306E\u8981\u7D20\u6570\u304C\u4E0D\u6B63: ${s}`);r.push({name:o.name,type:o.type,byteOffset:n,elemCount:s}),n+=s*a}return{fields:r,totalBytes:n}},cw={header:["nodeCount","surfaceCount","lbsBitLength","lbsWordCount","terminalBitLength","terminalWordCount"],arrays:[{name:"lbsWords",type:"u32",length:e=>e.lbsWordCount},{name:"terminalWords",type:"u32",length:e=>e.terminalWordCount},{name:"labels",type:"u16",length:e=>e.nodeCount}]},lw={header:["surfaceCount","entryCount","unitCount"],arrays:[{name:"entryIndex",type:"u32",length:e=>e.surfaceCount+1},{name:"unitIndex",type:"u32",length:e=>e.entryCount+1},{name:"unitPronOffset",type:"u32",length:e=>e.unitCount},{name:"leftId",type:"u16",length:e=>e.entryCount},{name:"rightId",type:"u16",length:e=>e.entryCount},{name:"cost",type:"i16",length:e=>e.entryCount},{name:"posId",type:"u16",length:e=>e.entryCount},{name:"chainRuleId",type:"u8",length:e=>e.entryCount},{name:"unitAccType",type:"u8",length:e=>e.unitCount},{name:"unitSurfLen",type:"u8",length:e=>e.unitCount},{name:"unitPronLen",type:"u8",length:e=>e.unitCount}]},uw={header:["poolLength"],arrays:[{name:"pool",type:"u16",length:e=>e.poolLength}]},pw={header:["rightSize","leftSize"],arrays:[{name:"data",type:"i16",length:e=>e.rightSize*e.leftSize}]},fw={header:["catCount"],arrays:[{name:"catTable",type:"u8",length:e=>e.catCount*4},{name:"catsPacked",type:"u16",length:()=>65536}]},mw={header:["catCount","recordCount"],arrays:[{name:"catIndex",type:"u32",length:e=>e.catCount+1},{name:"leftId",type:"u16",length:e=>e.recordCount},{name:"rightId",type:"u16",length:e=>e.recordCount},{name:"cost",type:"i16",length:e=>e.recordCount},{name:"posId",type:"u16",length:e=>e.recordCount}]},oa=(e,t,n,r)=>{if(n<r.header.length*4)throw new Error(`\u30BB\u30AF\u30B7\u30E7\u30F3\u5B9F\u9577 ${n} \u304C\u30D8\u30C3\u30C0 ${r.header.length*4}B \u3088\u308A\u77ED\u3044`);let o=new DataView(e,t,n),a={};r.header.forEach((d,c)=>{a[d]=o.getUint32(c*4,!0)});let s=MP(r,a);if(s.totalBytes!==n)throw new Error(`\u30BB\u30AF\u30B7\u30E7\u30F3\u5B9F\u9577 ${n} \u304C\u30EC\u30A4\u30A2\u30A6\u30C8\u8981\u6C42 ${s.totalBytes} \u3068\u4E00\u81F4\u3057\u306A\u3044`);let i={};for(let d of s.fields){let c=t+d.byteOffset;switch(d.type){case"u32":i[d.name]=new Uint32Array(e,c,d.elemCount);break;case"u16":i[d.name]=new Uint16Array(e,c,d.elemCount);break;case"i16":i[d.name]=new Int16Array(e,c,d.elemCount);break;case"u8":i[d.name]=new Uint8Array(e,c,d.elemCount);break}}return{scalars:a,arrays:i}};var LP=(()=>{let e=new Uint32Array(256);for(let t=0;t<256;t++){let n=t;for(let r=0;r<8;r++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n>>>0}return e})(),DP=e=>{let t=4294967295;for(let n=0;n<e.length;n++)t=LP[(t^e[n])&255]^t>>>8;return(t^4294967295)>>>0},vl=e=>DP(e).toString(16).padStart(8,"0");var $i=(e,t,n,r)=>{let o=r===null?"null":Array.isArray(r)?"array":typeof r;throw new Error(`${e} \u691C\u8A3C\u5931\u6557: ${t} \u306F ${n} \u3067\u3042\u308B\u3053\u3068\uFF08\u5B9F\u969B: ${o}\uFF09`)},FP=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),Vf=(e,t,n)=>FP(t)?t:$i(e,n,"\u30AA\u30D6\u30B8\u30A7\u30AF\u30C8",t),co=(e,t,n)=>typeof t=="string"?t:$i(e,n,"string",t),WP=(e,t,n)=>typeof t=="number"&&Number.isInteger(t)?t:$i(e,n,"\u6574\u6570",t),Kf=(e,t,n)=>Array.isArray(t)?t.map((r,o)=>co(e,r,`${n}[${o}]`)):$i(e,n,"\u914D\u5217",t),gw=(e,t,n,r)=>{let o=Vf(e,t,n),a={};for(let[s,i]of Object.entries(o))a[s]=r(i,`${n}.${s}`);return a},UP=["CHAR","CONN","LEXI","READ","TRIE","UNKD"];var hw=e=>{let t="META",n=Vf(t,e,"(root)"),r=Vf(t,n.source,"source"),o=Array.isArray(n.posTable)?n.posTable.map((s,i)=>{let d=Kf(t,s,`posTable[${i}]`);if(d.length!==6)throw new Error(`${t} \u691C\u8A3C\u5931\u6557: posTable[${i}] \u306F 6 \u5217\u3067\u3042\u308B\u3053\u3068\uFF08\u5B9F\u969B: ${d.length} \u5217\uFF09`);return d}):$i(t,"posTable","\u914D\u5217",n.posTable),a=gw(t,n.checksums,"checksums",(s,i)=>co(t,s,i));for(let s of UP)if(a[s]===void 0)throw new Error(`${t} \u691C\u8A3C\u5931\u6557: checksums \u306B ${s} \u304C\u7121\u3044\uFF08CRC \u691C\u8A3C\u304C\u9ED9\u3063\u3066\u629C\u3051\u308B\uFF09`);return{dictName:co(t,n.dictName,"dictName"),source:{repo:co(t,r.repo,"source.repo"),tag:co(t,r.tag,"source.tag")},builderVersion:co(t,n.builderVersion,"builderVersion"),buildDate:co(t,n.buildDate,"buildDate"),counts:gw(t,n.counts,"counts",(s,i)=>WP(t,s,i)),posTable:o,chainRuleTable:Kf(t,n.chainRuleTable,"chainRuleTable"),charCategories:Kf(t,n.charCategories,"charCategories"),checksums:a,license:co(t,n.license,"license")}};var vi=class e{trie;entryIndex;unitIndex;leftId;rightId;cost;posId;chainRuleId;unitAccType;unitSurfLen;unitPronLen;unitPronOffset;readPool;connData;connLeftSize;charCategories;charCatsPacked;defaultCategoryId;unkCatIndex;unkLeftId;unkRightId;unkCost;unkPosId;meta;constructor(t){this.trie=t.trie,this.entryIndex=t.lexi.entryIndex,this.unitIndex=t.lexi.unitIndex,this.leftId=t.lexi.leftId,this.rightId=t.lexi.rightId,this.cost=t.lexi.cost,this.posId=t.lexi.posId,this.chainRuleId=t.lexi.chainRuleId,this.unitAccType=t.lexi.unitAccType,this.unitSurfLen=t.lexi.unitSurfLen,this.unitPronLen=t.lexi.unitPronLen,this.unitPronOffset=t.lexi.unitPronOffset,this.readPool=t.readPool,this.connData=t.connData,this.connLeftSize=t.connLeftSize,this.charCategories=t.charCategories,this.charCatsPacked=t.charCatsPacked;let n=t.charCategories.findIndex(r=>r.name==="DEFAULT");if(n<0)throw new Error("DEFAULT \u30AB\u30C6\u30B4\u30EA\u304C\u8F9E\u66F8\u306B\u306A\u3044");this.defaultCategoryId=n,this.unkCatIndex=t.unk.catIndex,this.unkLeftId=t.unk.leftId,this.unkRightId=t.unk.rightId,this.unkCost=t.unk.cost,this.unkPosId=t.unk.posId,this.meta=t.meta}static load(t,n){let r=new es(t),o=r.section("META"),a=hw(JSON.parse(new TextDecoder().decode(new Uint8Array(t,o.offset,o.length))));if(n?.verifyChecksums!==!1)for(let[v,S]of Object.entries(a.checksums)){let _=r.section(v),A=vl(new Uint8Array(t,_.offset,_.length));if(A!==S)throw new Error(`\u30BB\u30AF\u30B7\u30E7\u30F3 ${v} \u306ECRC\u4E0D\u4E00\u81F4: ${A} != ${S}`)}let s=r.section("TRIE"),i=oa(t,s.offset,s.length,cw),d=new kl(new ki(i.arrays.lbsWords,i.scalars.lbsBitLength),i.arrays.labels,new ki(i.arrays.terminalWords,i.scalars.terminalBitLength),i.scalars.nodeCount,i.scalars.surfaceCount),c=r.section("LEXI"),l=oa(t,c.offset,c.length,lw),u=r.section("READ"),p=oa(t,u.offset,u.length,uw),f=r.section("CONN"),m=oa(t,f.offset,f.length,pw),g=r.section("CHAR"),y=oa(t,g.offset,g.length,fw),h=y.arrays.catTable,b=a.charCategories.map((v,S)=>({name:v,invoke:h[S*4]===1,group:h[S*4+1]===1,length:h[S*4+2]})),k=r.section("UNKD"),x=oa(t,k.offset,k.length,mw);return new e({trie:d,lexi:l.arrays,readPool:p.arrays.pool,connData:m.arrays.data,connLeftSize:m.scalars.leftSize,charCategories:b,charCatsPacked:y.arrays.catsPacked,unk:x.arrays,meta:a})}connectionCost(t,n){return this.connData[t*this.connLeftSize+n]}unitPron(t){let n=this.unitPronOffset[t],r=this.unitPronLen[t],o="";for(let a=0;a<r;a++){let s=this.readPool[n+a];s!==8217&&(o+=String.fromCharCode(s))}return o}unitPronRaw(t){let n=this.unitPronOffset[t],r=this.unitPronLen[t],o="";for(let a=0;a<r;a++)o+=String.fromCharCode(this.readPool[n+a]);return o}charCategoriesOf(t,n){if(t>65535)return n[0]=this.defaultCategoryId,1;let r=this.charCatsPacked[t],o=0;for(let a=0;a<16;a+=4){let s=r>>a&15;if(s===0)break;n[o++]=s-1}return o}};var yw=new Map([[32,12288],[165,65509],[92,65509],[45,8722],[126,12316],[96,8216],[34,8221],[39,8217],[65377,12290],[65378,12300],[65379,12301],[65380,12289],[65381,12539]]);{let e="\u30F2\u30A1\u30A3\u30A5\u30A7\u30A9\u30E3\u30E5\u30E7\u30C3\u30FC\u30A2\u30A4\u30A6\u30A8\u30AA\u30AB\u30AD\u30AF\u30B1\u30B3\u30B5\u30B7\u30B9\u30BB\u30BD\u30BF\u30C1\u30C4\u30C6\u30C8\u30CA\u30CB\u30CC\u30CD\u30CE\u30CF\u30D2\u30D5\u30D8\u30DB\u30DE\u30DF\u30E0\u30E1\u30E2\u30E4\u30E6\u30E8\u30E9\u30EA\u30EB\u30EC\u30ED\u30EF\u30F3";for(let t=0;t<e.length;t++)yw.set(65382+t,e.charCodeAt(t))}var jP=new Set([12441,12443,65438]),zP=new Set([12442,12444,65439]),bw=e=>{let t=new Map;for(let n=0;n<e.length;n+=2)t.set(e.charCodeAt(n),e.charCodeAt(n+1));return t},qP=bw("\u30AB\u30AC\u30AD\u30AE\u30AF\u30B0\u30B1\u30B2\u30B3\u30B4\u30B5\u30B6\u30B7\u30B8\u30B9\u30BA\u30BB\u30BC\u30BD\u30BE\u30BF\u30C0\u30C1\u30C2\u30C4\u30C5\u30C6\u30C7\u30C8\u30C9\u30CF\u30D0\u30D2\u30D3\u30D5\u30D6\u30D8\u30D9\u30DB\u30DC\u30A6\u30F4\u30EF\u30F7\u30F0\u30F8\u30F1\u30F9\u30F2\u30FA\u30FD\u30FE\u304B\u304C\u304D\u304E\u304F\u3050\u3051\u3052\u3053\u3054\u3055\u3056\u3057\u3058\u3059\u305A\u305B\u305C\u305D\u305E\u305F\u3060\u3061\u3062\u3064\u3065\u3066\u3067\u3068\u3069\u306F\u3070\u3072\u3073\u3075\u3076\u3078\u3079\u307B\u307C\u3046\u3094"),KP=bw("\u30CF\u30D1\u30D2\u30D4\u30D5\u30D7\u30D8\u30DA\u30DB\u30DD\u306F\u3071\u3072\u3074\u3075\u3077\u3078\u307A\u307B\u307D"),Si=e=>{let t="",n=-1;for(let r=0;r<e.length;r++){let o=e.charCodeAt(r),a=yw.get(o);a!==void 0?o=a:o>32&&o<127&&(o+=65248);let s=jP.has(o),i=zP.has(o);if(s||i){let d=n>=0?s?qP.get(n):KP.get(n):void 0;d!==void 0?t+=String.fromCharCode(d):n>=0&&(t+=String.fromCharCode(n)),n=-1}else n>=0&&(t+=String.fromCharCode(n)),n=o}return n>=0&&(t+=String.fromCharCode(n)),t},ww=e=>{let t=[],n=0;for(let r=0;r<e.length;r++){let o=e.charCodeAt(r);(o===10||o===9||o===12290||o===12289)&&(t.push({start:n,end:r+1}),n=r+1)}return n<e.length&&t.push({start:n,end:e.length}),t};var vw=[{key:"\u3044\u3047",expansion:[{kana:"\u30A4\u30A7",consonant:"y",vowel:"e"}]},{key:"\u3046\u3043",expansion:[{kana:"\u30A6\u30A3",consonant:"w",vowel:"i"}]},{key:"\u3046\u3047",expansion:[{kana:"\u30A6\u30A7",consonant:"w",vowel:"e"}]},{key:"\u3046\u3049",expansion:[{kana:"\u30A6\u30A9",consonant:"w",vowel:"o"}]},{key:"\u304D\u3047",expansion:[{kana:"\u30AD\u30A7",consonant:"ky",vowel:"e"}]},{key:"\u304D\u3083",expansion:[{kana:"\u30AD\u30E3",consonant:"ky",vowel:"a"}]},{key:"\u304D\u3085",expansion:[{kana:"\u30AD\u30E5",consonant:"ky",vowel:"u"}]},{key:"\u304D\u3087",expansion:[{kana:"\u30AD\u30E7",consonant:"ky",vowel:"o"}]},{key:"\u304E\u3047",expansion:[{kana:"\u30AE\u30A7",consonant:"gy",vowel:"e"}]},{key:"\u304E\u3083",expansion:[{kana:"\u30AE\u30E3",consonant:"gy",vowel:"a"}]},{key:"\u304E\u3085",expansion:[{kana:"\u30AE\u30E5",consonant:"gy",vowel:"u"}]},{key:"\u304E\u3087",expansion:[{kana:"\u30AE\u30E7",consonant:"gy",vowel:"o"}]},{key:"\u3057\u3047",expansion:[{kana:"\u30B7\u30A7",consonant:"sh",vowel:"e"}]},{key:"\u3057\u3083",expansion:[{kana:"\u30B7\u30E3",consonant:"sh",vowel:"a"}]},{key:"\u3057\u3085",expansion:[{kana:"\u30B7\u30E5",consonant:"sh",vowel:"u"}]},{key:"\u3057\u3087",expansion:[{kana:"\u30B7\u30E7",consonant:"sh",vowel:"o"}]},{key:"\u3058\u3047",expansion:[{kana:"\u30B8\u30A7",consonant:"j",vowel:"e"}]},{key:"\u3058\u3083",expansion:[{kana:"\u30B8\u30E3",consonant:"j",vowel:"a"}]},{key:"\u3058\u3085",expansion:[{kana:"\u30B8\u30E5",consonant:"j",vowel:"u"}]},{key:"\u3058\u3087",expansion:[{kana:"\u30B8\u30E7",consonant:"j",vowel:"o"}]},{key:"\u3059\u3043",expansion:[{kana:"\u30B9\u30A3",consonant:"s",vowel:"i"}]},{key:"\u305A\u3043",expansion:[{kana:"\u30BA\u30A3",consonant:"z",vowel:"i"}]},{key:"\u3061\u3047",expansion:[{kana:"\u30C1\u30A7",consonant:"ch",vowel:"e"}]},{key:"\u3061\u3083",expansion:[{kana:"\u30C1\u30E3",consonant:"ch",vowel:"a"}]},{key:"\u3061\u3085",expansion:[{kana:"\u30C1\u30E5",consonant:"ch",vowel:"u"}]},{key:"\u3061\u3087",expansion:[{kana:"\u30C1\u30E7",consonant:"ch",vowel:"o"}]},{key:"\u3064\u3041",expansion:[{kana:"\u30C4\u30A1",consonant:"ts",vowel:"a"}]},{key:"\u3064\u3043",expansion:[{kana:"\u30C4\u30A3",consonant:"ts",vowel:"i"}]},{key:"\u3064\u3047",expansion:[{kana:"\u30C4\u30A7",consonant:"ts",vowel:"e"}]},{key:"\u3064\u3049",expansion:[{kana:"\u30C4\u30A9",consonant:"ts",vowel:"o"}]},{key:"\u3066\u3043",expansion:[{kana:"\u30C6\u30A3",consonant:"t",vowel:"i"}]},{key:"\u3066\u3083",expansion:[{kana:"\u30C6\u30E3",consonant:"ty",vowel:"a"}]},{key:"\u3066\u3085",expansion:[{kana:"\u30C6\u30E5",consonant:"ty",vowel:"u"}]},{key:"\u3066\u3087",expansion:[{kana:"\u30C6\u30E7",consonant:"ty",vowel:"o"}]},{key:"\u3067\u3043",expansion:[{kana:"\u30C7\u30A3",consonant:"d",vowel:"i"}]},{key:"\u3067\u3083",expansion:[{kana:"\u30C7\u30E3",consonant:"dy",vowel:"a"}]},{key:"\u3067\u3085",expansion:[{kana:"\u30C7\u30E5",consonant:"dy",vowel:"u"}]},{key:"\u3067\u3087",expansion:[{kana:"\u30C7\u30E7",consonant:"dy",vowel:"o"}]},{key:"\u3068\u3045",expansion:[{kana:"\u30C8\u30A5",consonant:"t",vowel:"u"}]},{key:"\u3069\u3045",expansion:[{kana:"\u30C9\u30A5",consonant:"d",vowel:"u"}]},{key:"\u306B\u3047",expansion:[{kana:"\u30CB\u30A7",consonant:"ny",vowel:"e"}]},{key:"\u306B\u3083",expansion:[{kana:"\u30CB\u30E3",consonant:"ny",vowel:"a"}]},{key:"\u306B\u3085",expansion:[{kana:"\u30CB\u30E5",consonant:"ny",vowel:"u"}]},{key:"\u306B\u3087",expansion:[{kana:"\u30CB\u30E7",consonant:"ny",vowel:"o"}]},{key:"\u3072\u3047",expansion:[{kana:"\u30D2\u30A7",consonant:"hy",vowel:"e"}]},{key:"\u3072\u3083",expansion:[{kana:"\u30D2\u30E3",consonant:"hy",vowel:"a"}]},{key:"\u3072\u3085",expansion:[{kana:"\u30D2\u30E5",consonant:"hy",vowel:"u"}]},{key:"\u3072\u3087",expansion:[{kana:"\u30D2\u30E7",consonant:"hy",vowel:"o"}]},{key:"\u3073\u3047",expansion:[{kana:"\u30D3\u30A7",consonant:"by",vowel:"e"}]},{key:"\u3073\u3083",expansion:[{kana:"\u30D3\u30E3",consonant:"by",vowel:"a"}]},{key:"\u3073\u3085",expansion:[{kana:"\u30D3\u30E5",consonant:"by",vowel:"u"}]},{key:"\u3073\u3087",expansion:[{kana:"\u30D3\u30E7",consonant:"by",vowel:"o"}]},{key:"\u3074\u3047",expansion:[{kana:"\u30D4\u30A7",consonant:"py",vowel:"e"}]},{key:"\u3074\u3083",expansion:[{kana:"\u30D4\u30E3",consonant:"py",vowel:"a"}]},{key:"\u3074\u3085",expansion:[{kana:"\u30D4\u30E5",consonant:"py",vowel:"u"}]},{key:"\u3074\u3087",expansion:[{kana:"\u30D4\u30E7",consonant:"py",vowel:"o"}]},{key:"\u3075\u3041",expansion:[{kana:"\u30D5\u30A1",consonant:"f",vowel:"a"}]},{key:"\u3075\u3043",expansion:[{kana:"\u30D5\u30A3",consonant:"f",vowel:"i"}]},{key:"\u3075\u3047",expansion:[{kana:"\u30D5\u30A7",consonant:"f",vowel:"e"}]},{key:"\u3075\u3049",expansion:[{kana:"\u30D5\u30A9",consonant:"f",vowel:"o"}]},{key:"\u307F\u3047",expansion:[{kana:"\u30DF\u30A7",consonant:"my",vowel:"e"}]},{key:"\u307F\u3083",expansion:[{kana:"\u30DF\u30E3",consonant:"my",vowel:"a"}]},{key:"\u307F\u3085",expansion:[{kana:"\u30DF\u30E5",consonant:"my",vowel:"u"}]},{key:"\u307F\u3087",expansion:[{kana:"\u30DF\u30E7",consonant:"my",vowel:"o"}]},{key:"\u308A\u3047",expansion:[{kana:"\u30EA\u30A7",consonant:"ry",vowel:"e"}]},{key:"\u308A\u3083",expansion:[{kana:"\u30EA\u30E3",consonant:"ry",vowel:"a"}]},{key:"\u308A\u3085",expansion:[{kana:"\u30EA\u30E5",consonant:"ry",vowel:"u"}]},{key:"\u308A\u3087",expansion:[{kana:"\u30EA\u30E7",consonant:"ry",vowel:"o"}]},{key:"\u3094\u3041",expansion:[{kana:"\u30F4\u30A1",consonant:"v",vowel:"a"}]},{key:"\u3094\u3043",expansion:[{kana:"\u30F4\u30A3",consonant:"v",vowel:"i"}]},{key:"\u3094\u3047",expansion:[{kana:"\u30F4\u30A7",consonant:"v",vowel:"e"}]},{key:"\u3094\u3049",expansion:[{kana:"\u30F4\u30A9",consonant:"v",vowel:"o"}]},{key:"\u3094\u3083",expansion:[{kana:"\u30F4\u30E3",consonant:"by",vowel:"a"}]},{key:"\u3094\u3085",expansion:[{kana:"\u30F4\u30E5",consonant:"by",vowel:"u"}]},{key:"\u3094\u3087",expansion:[{kana:"\u30F4\u30E7",consonant:"by",vowel:"o"}]},{key:"\u30A4\u30A7",expansion:[{kana:"\u30A4\u30A7",consonant:"y",vowel:"e"}]},{key:"\u30A6\u30A3",expansion:[{kana:"\u30A6\u30A3",consonant:"w",vowel:"i"}]},{key:"\u30A6\u30A7",expansion:[{kana:"\u30A6\u30A7",consonant:"w",vowel:"e"}]},{key:"\u30A6\u30A9",expansion:[{kana:"\u30A6\u30A9",consonant:"w",vowel:"o"}]},{key:"\u30AD\u30A7",expansion:[{kana:"\u30AD\u30A7",consonant:"ky",vowel:"e"}]},{key:"\u30AD\u30E3",expansion:[{kana:"\u30AD\u30E3",consonant:"ky",vowel:"a"}]},{key:"\u30AD\u30E5",expansion:[{kana:"\u30AD\u30E5",consonant:"ky",vowel:"u"}]},{key:"\u30AD\u30E7",expansion:[{kana:"\u30AD\u30E7",consonant:"ky",vowel:"o"}]},{key:"\u30AE\u30A7",expansion:[{kana:"\u30AE\u30A7",consonant:"gy",vowel:"e"}]},{key:"\u30AE\u30E3",expansion:[{kana:"\u30AE\u30E3",consonant:"gy",vowel:"a"}]},{key:"\u30AE\u30E5",expansion:[{kana:"\u30AE\u30E5",consonant:"gy",vowel:"u"}]},{key:"\u30AE\u30E7",expansion:[{kana:"\u30AE\u30E7",consonant:"gy",vowel:"o"}]},{key:"\u30AF\u30EE",expansion:[{kana:"\u30AF\u30EE",consonant:"kw",vowel:"a"}]},{key:"\u30B0\u30EE",expansion:[{kana:"\u30B0\u30EE",consonant:"gw",vowel:"a"}]},{key:"\u30B7\u30A7",expansion:[{kana:"\u30B7\u30A7",consonant:"sh",vowel:"e"}]},{key:"\u30B7\u30E3",expansion:[{kana:"\u30B7\u30E3",consonant:"sh",vowel:"a"}]},{key:"\u30B7\u30E5",expansion:[{kana:"\u30B7\u30E5",consonant:"sh",vowel:"u"}]},{key:"\u30B7\u30E7",expansion:[{kana:"\u30B7\u30E7",consonant:"sh",vowel:"o"}]},{key:"\u30B8\u30A7",expansion:[{kana:"\u30B8\u30A7",consonant:"j",vowel:"e"}]},{key:"\u30B8\u30E3",expansion:[{kana:"\u30B8\u30E3",consonant:"j",vowel:"a"}]},{key:"\u30B8\u30E5",expansion:[{kana:"\u30B8\u30E5",consonant:"j",vowel:"u"}]},{key:"\u30B8\u30E7",expansion:[{kana:"\u30B8\u30E7",consonant:"j",vowel:"o"}]},{key:"\u30B9\u30A3",expansion:[{kana:"\u30B9\u30A3",consonant:"s",vowel:"i"}]},{key:"\u30BA\u30A3",expansion:[{kana:"\u30BA\u30A3",consonant:"z",vowel:"i"}]},{key:"\u30C1\u30A7",expansion:[{kana:"\u30C1\u30A7",consonant:"ch",vowel:"e"}]},{key:"\u30C1\u30E3",expansion:[{kana:"\u30C1\u30E3",consonant:"ch",vowel:"a"}]},{key:"\u30C1\u30E5",expansion:[{kana:"\u30C1\u30E5",consonant:"ch",vowel:"u"}]},{key:"\u30C1\u30E7",expansion:[{kana:"\u30C1\u30E7",consonant:"ch",vowel:"o"}]},{key:"\u30C4\u30A1",expansion:[{kana:"\u30C4\u30A1",consonant:"ts",vowel:"a"}]},{key:"\u30C4\u30A3",expansion:[{kana:"\u30C4\u30A3",consonant:"ts",vowel:"i"}]},{key:"\u30C4\u30A7",expansion:[{kana:"\u30C4\u30A7",consonant:"ts",vowel:"e"}]},{key:"\u30C4\u30A9",expansion:[{kana:"\u30C4\u30A9",consonant:"ts",vowel:"o"}]},{key:"\u30C6\u30A3",expansion:[{kana:"\u30C6\u30A3",consonant:"t",vowel:"i"}]},{key:"\u30C6\u30E3",expansion:[{kana:"\u30C6\u30E3",consonant:"ty",vowel:"a"}]},{key:"\u30C6\u30E5",expansion:[{kana:"\u30C6\u30E5",consonant:"ty",vowel:"u"}]},{key:"\u30C6\u30E7",expansion:[{kana:"\u30C6\u30E7",consonant:"ty",vowel:"o"}]},{key:"\u30C7\u30A3",expansion:[{kana:"\u30C7\u30A3",consonant:"d",vowel:"i"}]},{key:"\u30C7\u30E3",expansion:[{kana:"\u30C7\u30E3",consonant:"dy",vowel:"a"}]},{key:"\u30C7\u30E5",expansion:[{kana:"\u30C7\u30E5",consonant:"dy",vowel:"u"}]},{key:"\u30C7\u30E7",expansion:[{kana:"\u30C7\u30E7",consonant:"dy",vowel:"o"}]},{key:"\u30C8\u30A5",expansion:[{kana:"\u30C8\u30A5",consonant:"t",vowel:"u"}]},{key:"\u30C9\u30A5",expansion:[{kana:"\u30C9\u30A5",consonant:"d",vowel:"u"}]},{key:"\u30CB\u30A7",expansion:[{kana:"\u30CB\u30A7",consonant:"ny",vowel:"e"}]},{key:"\u30CB\u30E3",expansion:[{kana:"\u30CB\u30E3",consonant:"ny",vowel:"a"}]},{key:"\u30CB\u30E5",expansion:[{kana:"\u30CB\u30E5",consonant:"ny",vowel:"u"}]},{key:"\u30CB\u30E7",expansion:[{kana:"\u30CB\u30E7",consonant:"ny",vowel:"o"}]},{key:"\u30D2\u30A7",expansion:[{kana:"\u30D2\u30A7",consonant:"hy",vowel:"e"}]},{key:"\u30D2\u30E3",expansion:[{kana:"\u30D2\u30E3",consonant:"hy",vowel:"a"}]},{key:"\u30D2\u30E5",expansion:[{kana:"\u30D2\u30E5",consonant:"hy",vowel:"u"}]},{key:"\u30D2\u30E7",expansion:[{kana:"\u30D2\u30E7",consonant:"hy",vowel:"o"}]},{key:"\u30D3\u30A7",expansion:[{kana:"\u30D3\u30A7",consonant:"by",vowel:"e"}]},{key:"\u30D3\u30E3",expansion:[{kana:"\u30D3\u30E3",consonant:"by",vowel:"a"}]},{key:"\u30D3\u30E5",expansion:[{kana:"\u30D3\u30E5",consonant:"by",vowel:"u"}]},{key:"\u30D3\u30E7",expansion:[{kana:"\u30D3\u30E7",consonant:"by",vowel:"o"}]},{key:"\u30D4\u30A7",expansion:[{kana:"\u30D4\u30A7",consonant:"py",vowel:"e"}]},{key:"\u30D4\u30E3",expansion:[{kana:"\u30D4\u30E3",consonant:"py",vowel:"a"}]},{key:"\u30D4\u30E5",expansion:[{kana:"\u30D4\u30E5",consonant:"py",vowel:"u"}]},{key:"\u30D4\u30E7",expansion:[{kana:"\u30D4\u30E7",consonant:"py",vowel:"o"}]},{key:"\u30D5\u30A1",expansion:[{kana:"\u30D5\u30A1",consonant:"f",vowel:"a"}]},{key:"\u30D5\u30A3",expansion:[{kana:"\u30D5\u30A3",consonant:"f",vowel:"i"}]},{key:"\u30D5\u30A7",expansion:[{kana:"\u30D5\u30A7",consonant:"f",vowel:"e"}]},{key:"\u30D5\u30A9",expansion:[{kana:"\u30D5\u30A9",consonant:"f",vowel:"o"}]},{key:"\u30DF\u30A7",expansion:[{kana:"\u30DF\u30A7",consonant:"my",vowel:"e"}]},{key:"\u30DF\u30E3",expansion:[{kana:"\u30DF\u30E3",consonant:"my",vowel:"a"}]},{key:"\u30DF\u30E5",expansion:[{kana:"\u30DF\u30E5",consonant:"my",vowel:"u"}]},{key:"\u30DF\u30E7",expansion:[{kana:"\u30DF\u30E7",consonant:"my",vowel:"o"}]},{key:"\u30EA\u30A7",expansion:[{kana:"\u30EA\u30A7",consonant:"ry",vowel:"e"}]},{key:"\u30EA\u30E3",expansion:[{kana:"\u30EA\u30E3",consonant:"ry",vowel:"a"}]},{key:"\u30EA\u30E5",expansion:[{kana:"\u30EA\u30E5",consonant:"ry",vowel:"u"}]},{key:"\u30EA\u30E7",expansion:[{kana:"\u30EA\u30E7",consonant:"ry",vowel:"o"}]},{key:"\u30F4\u30A1",expansion:[{kana:"\u30F4\u30A1",consonant:"v",vowel:"a"}]},{key:"\u30F4\u30A3",expansion:[{kana:"\u30F4\u30A3",consonant:"v",vowel:"i"}]},{key:"\u30F4\u30A7",expansion:[{kana:"\u30F4\u30A7",consonant:"v",vowel:"e"}]},{key:"\u30F4\u30A9",expansion:[{kana:"\u30F4\u30A9",consonant:"v",vowel:"o"}]},{key:"\u30F4\u30E3",expansion:[{kana:"\u30F4\u30E3",consonant:"by",vowel:"a"}]},{key:"\u30F4\u30E5",expansion:[{kana:"\u30F4\u30E5",consonant:"by",vowel:"u"}]},{key:"\u30F4\u30E7",expansion:[{kana:"\u30F4\u30E7",consonant:"by",vowel:"o"}]}],Sw=[{key:"\u3041",expansion:[{kana:"\u30A1",consonant:null,vowel:"a"}]},{key:"\u3042",expansion:[{kana:"\u30A2",consonant:null,vowel:"a"}]},{key:"\u3043",expansion:[{kana:"\u30A3",consonant:null,vowel:"i"}]},{key:"\u3044",expansion:[{kana:"\u30A4",consonant:null,vowel:"i"}]},{key:"\u3045",expansion:[{kana:"\u30A5",consonant:null,vowel:"u"}]},{key:"\u3046",expansion:[{kana:"\u30A6",consonant:null,vowel:"u"}]},{key:"\u3047",expansion:[{kana:"\u30A7",consonant:null,vowel:"e"}]},{key:"\u3048",expansion:[{kana:"\u30A8",consonant:null,vowel:"e"}]},{key:"\u3049",expansion:[{kana:"\u30A9",consonant:null,vowel:"o"}]},{key:"\u304A",expansion:[{kana:"\u30AA",consonant:null,vowel:"o"}]},{key:"\u304B",expansion:[{kana:"\u30AB",consonant:"k",vowel:"a"}]},{key:"\u304C",expansion:[{kana:"\u30AC",consonant:"g",vowel:"a"}]},{key:"\u304D",expansion:[{kana:"\u30AD",consonant:"k",vowel:"i"}]},{key:"\u304E",expansion:[{kana:"\u30AE",consonant:"g",vowel:"i"}]},{key:"\u304F",expansion:[{kana:"\u30AF",consonant:"k",vowel:"u"}]},{key:"\u3050",expansion:[{kana:"\u30B0",consonant:"g",vowel:"u"}]},{key:"\u3051",expansion:[{kana:"\u30B1",consonant:"k",vowel:"e"}]},{key:"\u3052",expansion:[{kana:"\u30B2",consonant:"g",vowel:"e"}]},{key:"\u3053",expansion:[{kana:"\u30B3",consonant:"k",vowel:"o"}]},{key:"\u3054",expansion:[{kana:"\u30B4",consonant:"g",vowel:"o"}]},{key:"\u3055",expansion:[{kana:"\u30B5",consonant:"s",vowel:"a"}]},{key:"\u3056",expansion:[{kana:"\u30B6",consonant:"z",vowel:"a"}]},{key:"\u3057",expansion:[{kana:"\u30B7",consonant:"sh",vowel:"i"}]},{key:"\u3058",expansion:[{kana:"\u30B8",consonant:"j",vowel:"i"}]},{key:"\u3059",expansion:[{kana:"\u30B9",consonant:"s",vowel:"u"}]},{key:"\u305A",expansion:[{kana:"\u30BA",consonant:"z",vowel:"u"}]},{key:"\u305B",expansion:[{kana:"\u30BB",consonant:"s",vowel:"e"}]},{key:"\u305C",expansion:[{kana:"\u30BC",consonant:"z",vowel:"e"}]},{key:"\u305D",expansion:[{kana:"\u30BD",consonant:"s",vowel:"o"}]},{key:"\u305E",expansion:[{kana:"\u30BE",consonant:"z",vowel:"o"}]},{key:"\u305F",expansion:[{kana:"\u30BF",consonant:"t",vowel:"a"}]},{key:"\u3060",expansion:[{kana:"\u30C0",consonant:"d",vowel:"a"}]},{key:"\u3061",expansion:[{kana:"\u30C1",consonant:"ch",vowel:"i"}]},{key:"\u3062",expansion:[{kana:"\u30C2",consonant:"j",vowel:"i"}]},{key:"\u3063",expansion:[{kana:"\u30C3",consonant:"cl",vowel:"cl"}]},{key:"\u3064",expansion:[{kana:"\u30C4",consonant:"ts",vowel:"u"}]},{key:"\u3065",expansion:[{kana:"\u30C5",consonant:"z",vowel:"u"}]},{key:"\u3066",expansion:[{kana:"\u30C6",consonant:"t",vowel:"e"}]},{key:"\u3067",expansion:[{kana:"\u30C7",consonant:"d",vowel:"e"}]},{key:"\u3068",expansion:[{kana:"\u30C8",consonant:"t",vowel:"o"}]},{key:"\u3069",expansion:[{kana:"\u30C9",consonant:"d",vowel:"o"}]},{key:"\u306A",expansion:[{kana:"\u30CA",consonant:"n",vowel:"a"}]},{key:"\u306B",expansion:[{kana:"\u30CB",consonant:"n",vowel:"i"}]},{key:"\u306C",expansion:[{kana:"\u30CC",consonant:"n",vowel:"u"}]},{key:"\u306D",expansion:[{kana:"\u30CD",consonant:"n",vowel:"e"}]},{key:"\u306E",expansion:[{kana:"\u30CE",consonant:"n",vowel:"o"}]},{key:"\u306F",expansion:[{kana:"\u30CF",consonant:"h",vowel:"a"}]},{key:"\u3070",expansion:[{kana:"\u30D0",consonant:"b",vowel:"a"}]},{key:"\u3071",expansion:[{kana:"\u30D1",consonant:"p",vowel:"a"}]},{key:"\u3072",expansion:[{kana:"\u30D2",consonant:"h",vowel:"i"}]},{key:"\u3073",expansion:[{kana:"\u30D3",consonant:"b",vowel:"i"}]},{key:"\u3074",expansion:[{kana:"\u30D4",consonant:"p",vowel:"i"}]},{key:"\u3075",expansion:[{kana:"\u30D5",consonant:"f",vowel:"u"}]},{key:"\u3076",expansion:[{kana:"\u30D6",consonant:"b",vowel:"u"}]},{key:"\u3077",expansion:[{kana:"\u30D7",consonant:"p",vowel:"u"}]},{key:"\u3078",expansion:[{kana:"\u30D8",consonant:"h",vowel:"e"}]},{key:"\u3079",expansion:[{kana:"\u30D9",consonant:"b",vowel:"e"}]},{key:"\u307A",expansion:[{kana:"\u30DA",consonant:"p",vowel:"e"}]},{key:"\u307B",expansion:[{kana:"\u30DB",consonant:"h",vowel:"o"}]},{key:"\u307C",expansion:[{kana:"\u30DC",consonant:"b",vowel:"o"}]},{key:"\u307D",expansion:[{kana:"\u30DD",consonant:"p",vowel:"o"}]},{key:"\u307E",expansion:[{kana:"\u30DE",consonant:"m",vowel:"a"}]},{key:"\u307F",expansion:[{kana:"\u30DF",consonant:"m",vowel:"i"}]},{key:"\u3080",expansion:[{kana:"\u30E0",consonant:"m",vowel:"u"}]},{key:"\u3081",expansion:[{kana:"\u30E1",consonant:"m",vowel:"e"}]},{key:"\u3082",expansion:[{kana:"\u30E2",consonant:"m",vowel:"o"}]},{key:"\u3083",expansion:[{kana:"\u30E3",consonant:"y",vowel:"a"}]},{key:"\u3084",expansion:[{kana:"\u30E4",consonant:"y",vowel:"a"}]},{key:"\u3085",expansion:[{kana:"\u30E5",consonant:"y",vowel:"u"}]},{key:"\u3086",expansion:[{kana:"\u30E6",consonant:"y",vowel:"u"}]},{key:"\u3087",expansion:[{kana:"\u30E7",consonant:"y",vowel:"o"}]},{key:"\u3088",expansion:[{kana:"\u30E8",consonant:"y",vowel:"o"}]},{key:"\u3089",expansion:[{kana:"\u30E9",consonant:"r",vowel:"a"}]},{key:"\u308A",expansion:[{kana:"\u30EA",consonant:"r",vowel:"i"}]},{key:"\u308B",expansion:[{kana:"\u30EB",consonant:"r",vowel:"u"}]},{key:"\u308C",expansion:[{kana:"\u30EC",consonant:"r",vowel:"e"}]},{key:"\u308D",expansion:[{kana:"\u30ED",consonant:"r",vowel:"o"}]},{key:"\u308F",expansion:[{kana:"\u30EF",consonant:"w",vowel:"a"}]},{key:"\u3090",expansion:[{kana:"\u30F0",consonant:null,vowel:"i"}]},{key:"\u3091",expansion:[{kana:"\u30F1",consonant:null,vowel:"e"}]},{key:"\u3092",expansion:[{kana:"\u30F2",consonant:null,vowel:"o"}]},{key:"\u3093",expansion:[{kana:"\u30F3",consonant:"N",vowel:"N"}]},{key:"\u3094",expansion:[{kana:"\u30F4",consonant:"v",vowel:"u"}]},{key:"\u30A1",expansion:[{kana:"\u30A1",consonant:null,vowel:"a"}]},{key:"\u30A2",expansion:[{kana:"\u30A2",consonant:null,vowel:"a"}]},{key:"\u30A3",expansion:[{kana:"\u30A3",consonant:null,vowel:"i"}]},{key:"\u30A4",expansion:[{kana:"\u30A4",consonant:null,vowel:"i"}]},{key:"\u30A5",expansion:[{kana:"\u30A5",consonant:null,vowel:"u"}]},{key:"\u30A6",expansion:[{kana:"\u30A6",consonant:null,vowel:"u"}]},{key:"\u30A7",expansion:[{kana:"\u30A7",consonant:null,vowel:"e"}]},{key:"\u30A8",expansion:[{kana:"\u30A8",consonant:null,vowel:"e"}]},{key:"\u30A9",expansion:[{kana:"\u30A9",consonant:null,vowel:"o"}]},{key:"\u30AA",expansion:[{kana:"\u30AA",consonant:null,vowel:"o"}]},{key:"\u30AB",expansion:[{kana:"\u30AB",consonant:"k",vowel:"a"}]},{key:"\u30AC",expansion:[{kana:"\u30AC",consonant:"g",vowel:"a"}]},{key:"\u30AD",expansion:[{kana:"\u30AD",consonant:"k",vowel:"i"}]},{key:"\u30AE",expansion:[{kana:"\u30AE",consonant:"g",vowel:"i"}]},{key:"\u30AF",expansion:[{kana:"\u30AF",consonant:"k",vowel:"u"}]},{key:"\u30B0",expansion:[{kana:"\u30B0",consonant:"g",vowel:"u"}]},{key:"\u30B1",expansion:[{kana:"\u30B1",consonant:"k",vowel:"e"}]},{key:"\u30B2",expansion:[{kana:"\u30B2",consonant:"g",vowel:"e"}]},{key:"\u30B3",expansion:[{kana:"\u30B3",consonant:"k",vowel:"o"}]},{key:"\u30B4",expansion:[{kana:"\u30B4",consonant:"g",vowel:"o"}]},{key:"\u30B5",expansion:[{kana:"\u30B5",consonant:"s",vowel:"a"}]},{key:"\u30B6",expansion:[{kana:"\u30B6",consonant:"z",vowel:"a"}]},{key:"\u30B7",expansion:[{kana:"\u30B7",consonant:"sh",vowel:"i"}]},{key:"\u30B8",expansion:[{kana:"\u30B8",consonant:"j",vowel:"i"}]},{key:"\u30B9",expansion:[{kana:"\u30B9",consonant:"s",vowel:"u"}]},{key:"\u30BA",expansion:[{kana:"\u30BA",consonant:"z",vowel:"u"}]},{key:"\u30BB",expansion:[{kana:"\u30BB",consonant:"s",vowel:"e"}]},{key:"\u30BC",expansion:[{kana:"\u30BC",consonant:"z",vowel:"e"}]},{key:"\u30BD",expansion:[{kana:"\u30BD",consonant:"s",vowel:"o"}]},{key:"\u30BE",expansion:[{kana:"\u30BE",consonant:"z",vowel:"o"}]},{key:"\u30BF",expansion:[{kana:"\u30BF",consonant:"t",vowel:"a"}]},{key:"\u30C0",expansion:[{kana:"\u30C0",consonant:"d",vowel:"a"}]},{key:"\u30C1",expansion:[{kana:"\u30C1",consonant:"ch",vowel:"i"}]},{key:"\u30C2",expansion:[{kana:"\u30C2",consonant:"j",vowel:"i"}]},{key:"\u30C3",expansion:[{kana:"\u30C3",consonant:"cl",vowel:"cl"}]},{key:"\u30C4",expansion:[{kana:"\u30C4",consonant:"ts",vowel:"u"}]},{key:"\u30C5",expansion:[{kana:"\u30C5",consonant:"z",vowel:"u"}]},{key:"\u30C6",expansion:[{kana:"\u30C6",consonant:"t",vowel:"e"}]},{key:"\u30C7",expansion:[{kana:"\u30C7",consonant:"d",vowel:"e"}]},{key:"\u30C8",expansion:[{kana:"\u30C8",consonant:"t",vowel:"o"}]},{key:"\u30C9",expansion:[{kana:"\u30C9",consonant:"d",vowel:"o"}]},{key:"\u30CA",expansion:[{kana:"\u30CA",consonant:"n",vowel:"a"}]},{key:"\u30CB",expansion:[{kana:"\u30CB",consonant:"n",vowel:"i"}]},{key:"\u30CC",expansion:[{kana:"\u30CC",consonant:"n",vowel:"u"}]},{key:"\u30CD",expansion:[{kana:"\u30CD",consonant:"n",vowel:"e"}]},{key:"\u30CE",expansion:[{kana:"\u30CE",consonant:"n",vowel:"o"}]},{key:"\u30CF",expansion:[{kana:"\u30CF",consonant:"h",vowel:"a"}]},{key:"\u30D0",expansion:[{kana:"\u30D0",consonant:"b",vowel:"a"}]},{key:"\u30D1",expansion:[{kana:"\u30D1",consonant:"p",vowel:"a"}]},{key:"\u30D2",expansion:[{kana:"\u30D2",consonant:"h",vowel:"i"}]},{key:"\u30D3",expansion:[{kana:"\u30D3",consonant:"b",vowel:"i"}]},{key:"\u30D4",expansion:[{kana:"\u30D4",consonant:"p",vowel:"i"}]},{key:"\u30D5",expansion:[{kana:"\u30D5",consonant:"f",vowel:"u"}]},{key:"\u30D6",expansion:[{kana:"\u30D6",consonant:"b",vowel:"u"}]},{key:"\u30D7",expansion:[{kana:"\u30D7",consonant:"p",vowel:"u"}]},{key:"\u30D8",expansion:[{kana:"\u30D8",consonant:"h",vowel:"e"}]},{key:"\u30D9",expansion:[{kana:"\u30D9",consonant:"b",vowel:"e"}]},{key:"\u30DA",expansion:[{kana:"\u30DA",consonant:"p",vowel:"e"}]},{key:"\u30DB",expansion:[{kana:"\u30DB",consonant:"h",vowel:"o"}]},{key:"\u30DC",expansion:[{kana:"\u30DC",consonant:"b",vowel:"o"}]},{key:"\u30DD",expansion:[{kana:"\u30DD",consonant:"p",vowel:"o"}]},{key:"\u30DE",expansion:[{kana:"\u30DE",consonant:"m",vowel:"a"}]},{key:"\u30DF",expansion:[{kana:"\u30DF",consonant:"m",vowel:"i"}]},{key:"\u30E0",expansion:[{kana:"\u30E0",consonant:"m",vowel:"u"}]},{key:"\u30E1",expansion:[{kana:"\u30E1",consonant:"m",vowel:"e"}]},{key:"\u30E2",expansion:[{kana:"\u30E2",consonant:"m",vowel:"o"}]},{key:"\u30E3",expansion:[{kana:"\u30E3",consonant:"y",vowel:"a"}]},{key:"\u30E4",expansion:[{kana:"\u30E4",consonant:"y",vowel:"a"}]},{key:"\u30E5",expansion:[{kana:"\u30E5",consonant:"y",vowel:"u"}]},{key:"\u30E6",expansion:[{kana:"\u30E6",consonant:"y",vowel:"u"}]},{key:"\u30E7",expansion:[{kana:"\u30E7",consonant:"y",vowel:"o"}]},{key:"\u30E8",expansion:[{kana:"\u30E8",consonant:"y",vowel:"o"}]},{key:"\u30E9",expansion:[{kana:"\u30E9",consonant:"r",vowel:"a"}]},{key:"\u30EA",expansion:[{kana:"\u30EA",consonant:"r",vowel:"i"}]},{key:"\u30EB",expansion:[{kana:"\u30EB",consonant:"r",vowel:"u"}]},{key:"\u30EC",expansion:[{kana:"\u30EC",consonant:"r",vowel:"e"}]},{key:"\u30ED",expansion:[{kana:"\u30ED",consonant:"r",vowel:"o"}]},{key:"\u30EE",expansion:[{kana:"\u30EE",consonant:"w",vowel:"a"}]},{key:"\u30EF",expansion:[{kana:"\u30EF",consonant:"w",vowel:"a"}]},{key:"\u30F0",expansion:[{kana:"\u30F0",consonant:null,vowel:"i"}]},{key:"\u30F1",expansion:[{kana:"\u30F1",consonant:null,vowel:"e"}]},{key:"\u30F2",expansion:[{kana:"\u30F2",consonant:null,vowel:"o"}]},{key:"\u30F3",expansion:[{kana:"\u30F3",consonant:"N",vowel:"N"}]},{key:"\u30F4",expansion:[{kana:"\u30F4",consonant:"v",vowel:"u"}]},{key:"\u30F5",expansion:[{kana:"\u30F5",consonant:"k",vowel:"a"}]},{key:"\u30F6",expansion:[{kana:"\u30F6",consonant:"k",vowel:"e"}]},{key:"\u30FC",expansion:[{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF21",expansion:[{kana:"\u30A8",consonant:null,vowel:"e"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF22",expansion:[{kana:"\u30D3",consonant:"b",vowel:"i"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF23",expansion:[{kana:"\u30B7",consonant:"sh",vowel:"i"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF24",expansion:[{kana:"\u30C7\u30A3",consonant:"d",vowel:"i"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF25",expansion:[{kana:"\u30A4",consonant:null,vowel:"i"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF26",expansion:[{kana:"\u30A8",consonant:null,vowel:"e"},{kana:"\u30D5",consonant:"f",vowel:"u"}]},{key:"\uFF27",expansion:[{kana:"\u30B8",consonant:"j",vowel:"i"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF28",expansion:[{kana:"\u30A8",consonant:null,vowel:"e"},{kana:"\u30A4",consonant:null,vowel:"i"},{kana:"\u30C1",consonant:"ch",vowel:"i"}]},{key:"\uFF29",expansion:[{kana:"\u30A2",consonant:null,vowel:"a"},{kana:"\u30A4",consonant:null,vowel:"i"}]},{key:"\uFF2A",expansion:[{kana:"\u30B8\u30A7",consonant:"j",vowel:"e"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF2B",expansion:[{kana:"\u30B1",consonant:"k",vowel:"e"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF2C",expansion:[{kana:"\u30A8",consonant:null,vowel:"e"},{kana:"\u30EB",consonant:"r",vowel:"u"}]},{key:"\uFF2D",expansion:[{kana:"\u30A8",consonant:null,vowel:"e"},{kana:"\u30E0",consonant:"m",vowel:"u"}]},{key:"\uFF2E",expansion:[{kana:"\u30A8",consonant:null,vowel:"e"},{kana:"\u30CC",consonant:"n",vowel:"u"}]},{key:"\uFF2F",expansion:[{kana:"\u30AA",consonant:null,vowel:"o"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF30",expansion:[{kana:"\u30D4",consonant:"p",vowel:"i"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF31",expansion:[{kana:"\u30AD\u30E5",consonant:"ky",vowel:"u"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF32",expansion:[{kana:"\u30A2",consonant:null,vowel:"a"},{kana:"\u30FC",consonant:"-",vowel:"long"},{kana:"\u30EB",consonant:"r",vowel:"u"}]},{key:"\uFF33",expansion:[{kana:"\u30A8",consonant:null,vowel:"e"},{kana:"\u30B9",consonant:"s",vowel:"u"}]},{key:"\uFF34",expansion:[{kana:"\u30C6\u30A3",consonant:"t",vowel:"i"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF35",expansion:[{kana:"\u30E6",consonant:"y",vowel:"u"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF36",expansion:[{kana:"\u30D6",consonant:"b",vowel:"u"},{kana:"\u30A4",consonant:null,vowel:"i"}]},{key:"\uFF37",expansion:[{kana:"\u30C0",consonant:"d",vowel:"a"},{kana:"\u30D6",consonant:"b",vowel:"u"},{kana:"\u30EA\u30E5",consonant:"ry",vowel:"u"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF38",expansion:[{kana:"\u30A8",consonant:null,vowel:"e"},{kana:"\u30C3",consonant:"cl",vowel:"cl"},{kana:"\u30AF",consonant:"k",vowel:"u"},{kana:"\u30B9",consonant:"s",vowel:"u"}]},{key:"\uFF39",expansion:[{kana:"\u30EF",consonant:"w",vowel:"a"},{kana:"\u30A4",consonant:null,vowel:"i"}]},{key:"\uFF3A",expansion:[{kana:"\u30BA\u30A3",consonant:"z",vowel:"i"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF41",expansion:[{kana:"\u30A8",consonant:null,vowel:"e"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF42",expansion:[{kana:"\u30D3",consonant:"b",vowel:"i"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF43",expansion:[{kana:"\u30B7",consonant:"sh",vowel:"i"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF44",expansion:[{kana:"\u30C7\u30A3",consonant:"d",vowel:"i"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF45",expansion:[{kana:"\u30A4",consonant:null,vowel:"i"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF46",expansion:[{kana:"\u30A8",consonant:null,vowel:"e"},{kana:"\u30D5",consonant:"f",vowel:"u"}]},{key:"\uFF47",expansion:[{kana:"\u30B8",consonant:"j",vowel:"i"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF48",expansion:[{kana:"\u30A8",consonant:null,vowel:"e"},{kana:"\u30A4",consonant:null,vowel:"i"},{kana:"\u30C1",consonant:"ch",vowel:"i"}]},{key:"\uFF49",expansion:[{kana:"\u30A2",consonant:null,vowel:"a"},{kana:"\u30A4",consonant:null,vowel:"i"}]},{key:"\uFF4A",expansion:[{kana:"\u30B8\u30A7",consonant:"j",vowel:"e"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF4B",expansion:[{kana:"\u30B1",consonant:"k",vowel:"e"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF4C",expansion:[{kana:"\u30A8",consonant:null,vowel:"e"},{kana:"\u30EB",consonant:"r",vowel:"u"}]},{key:"\uFF4D",expansion:[{kana:"\u30A8",consonant:null,vowel:"e"},{kana:"\u30E0",consonant:"m",vowel:"u"}]},{key:"\uFF4E",expansion:[{kana:"\u30A8",consonant:null,vowel:"e"},{kana:"\u30CC",consonant:"n",vowel:"u"}]},{key:"\uFF4F",expansion:[{kana:"\u30AA",consonant:null,vowel:"o"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF50",expansion:[{kana:"\u30D4",consonant:"p",vowel:"i"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF51",expansion:[{kana:"\u30AD\u30E5",consonant:"ky",vowel:"u"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF52",expansion:[{kana:"\u30A2",consonant:null,vowel:"a"},{kana:"\u30FC",consonant:"-",vowel:"long"},{kana:"\u30EB",consonant:"r",vowel:"u"}]},{key:"\uFF53",expansion:[{kana:"\u30A8",consonant:null,vowel:"e"},{kana:"\u30B9",consonant:"s",vowel:"u"}]},{key:"\uFF54",expansion:[{kana:"\u30C6\u30A3",consonant:"t",vowel:"i"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF55",expansion:[{kana:"\u30E6",consonant:"y",vowel:"u"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF56",expansion:[{kana:"\u30D6",consonant:"b",vowel:"u"},{kana:"\u30A4",consonant:null,vowel:"i"}]},{key:"\uFF57",expansion:[{kana:"\u30C0",consonant:"d",vowel:"a"},{kana:"\u30D6",consonant:"b",vowel:"u"},{kana:"\u30EA\u30E5",consonant:"ry",vowel:"u"},{kana:"\u30FC",consonant:"-",vowel:"long"}]},{key:"\uFF58",expansion:[{kana:"\u30A8",consonant:null,vowel:"e"},{kana:"\u30C3",consonant:"cl",vowel:"cl"},{kana:"\u30AF",consonant:"k",vowel:"u"},{kana:"\u30B9",consonant:"s",vowel:"u"}]},{key:"\uFF59",expansion:[{kana:"\u30EF",consonant:"w",vowel:"a"},{kana:"\u30A4",consonant:null,vowel:"i"}]},{key:"\uFF5A",expansion:[{kana:"\u30BA\u30A3",consonant:"z",vowel:"i"},{kana:"\u30FC",consonant:"-",vowel:"long"}]}],Hf=new Map(vw.map(e=>[e.key,e.expansion])),xw=new Map(Sw.map(e=>[e.key,e.expansion])),FD=[...vw,...Sw],_w=e=>Hf.has(e)||xw.has(e),kw="\uFF1F",VP="\u3001",$w="\u2019",HP=e=>{if(e===kw)return[{start:0,end:e.length,moras:[{kana:kw,consonant:null,vowel:"",pseudo:"question"}],devoiced:[]}];let t=[],n=0,r=[],o=[],a=0,s=c=>{r.length!==0&&(t.push({start:n,end:c,moras:r,devoiced:o}),r=[],o=[],n=c)},i=(c,l)=>{t.push({start:c,end:l,moras:[{kana:VP,consonant:null,vowel:"",pseudo:"touten"}],devoiced:[]})},d=0;for(;d<e.length;){let c=e.length-d>=2?e.slice(d,d+2):void 0,l=(c!==void 0?Hf.get(c):void 0)??xw.get(e[d]);if(l===void 0){d+=1;continue}let u=c!==void 0&&Hf.has(c)?2:1;a!==d&&(s(a),i(n,d),n=d);let p=e[d+u]===$w;if(p)for(let f=0;f<l.length;f++)o.push(r.length+f);r.push(...l),a=d+u+(p?$w.length:0),d=a}return s(a),a!==e.length&&i(a,e.length),t};var Fn=e=>HP(e);var Aw=(e,t)=>{let n=e.charCodeAt(t);if(n>=55296&&n<=56319&&t+1<e.length){let r=e.charCodeAt(t+1);if(r>=56320&&r<=57343)return 2}return 1},Rw=(e,t,n)=>{let r=t.length;if(r===0)return[];let o=[],a=Array.from({length:r+1},()=>[]),s=[],i=[],d=g=>{let y=1/0,h=-2;if(g.start===0)y=e.connectionCost(0,g.leftId),h=-1;else for(let k of a[g.start]){let x=s[k]+e.connectionCost(o[k].rightId,g.leftId);x<y&&(y=x,h=k)}if(h===-2)throw new Error("\u5230\u9054\u4E0D\u80FD\u4F4D\u7F6E\u3078\u306E\u30CE\u30FC\u30C9\u8FFD\u52A0\uFF08\u5185\u90E8\u4E0D\u5909\u6761\u4EF6\u9055\u53CD\uFF09");let b=o.length;o.push(g),s.push(y+g.wordCost),i.push(h),a[g.end].push(b)},c=[0,0,0,0],l=-1,u=0;for(;u<r;){let g=Aw(t,u);if(u>0&&a[u].length===0){u+=g;continue}let y=!1;if(e.trie.commonPrefixSearch(t,u,(h,b)=>{let k=e.entryIndex[h],x=e.entryIndex[h+1];for(let v=k;v<x;v++)d({start:u,end:b,entryIdx:v,unkIdx:-1,overlayIdx:-1,leftId:e.leftId[v],rightId:e.rightId[v],wordCost:e.cost[v]}),y=!0}),n!==void 0&&n.lookup(t,u,(h,b)=>{let k=n.entries[h];d({start:u,end:b,entryIdx:-1,unkIdx:-1,overlayIdx:h,leftId:k.leftId,rightId:k.rightId,wordCost:k.cost}),y=!0}),l<=u){let h=g===2?t.codePointAt(u):t.charCodeAt(u),b=e.charCategoriesOf(h,c);for(let k=0;k<b;k++){let x=c[k],v=e.charCategories[x];if(!v.invoke&&y)continue;let S=u+g;if(v.group){let P=[0,0,0,0],C=S;for(;C<r;){let G=Aw(t,C),M=G===2?t.codePointAt(C):t.charCodeAt(C),O=e.charCategoriesOf(M,P);if(k<O&&P[k]===x)C+=G;else break}S=C}let _=e.unkCatIndex[x],A=e.unkCatIndex[x+1];for(let P=_;P<A;P++)d({start:u,end:S,entryIdx:-1,unkIdx:P,overlayIdx:-1,leftId:e.unkLeftId[P],rightId:e.unkRightId[P],wordCost:e.unkCost[P]});A>_&&(l=S)}}u+=g}let p=-1,f=1/0;for(let g of a[r]){let y=s[g]+e.connectionCost(o[g].rightId,0);y<f&&(f=y,p=g)}if(p<0)throw new Error(`\u7D4C\u8DEF\u304C\u5B58\u5728\u3057\u306A\u3044\uFF08\u5185\u90E8\u4E0D\u5909\u6761\u4EF6\u9055\u53CD\uFF09: ${t.slice(0,30)}`);let m=[];for(let g=p;g>=0;g=i[g])m.push(o[g]);return m.reverse()};var YP=255,Pw=(e,t,n)=>{let r=Si(t),o=e.charCategories.findIndex(c=>c.name==="SPACE"),a=[0,0,0,0],s=c=>{if(o<0)return!1;for(let l of c){let u=e.charCategoriesOf(l.codePointAt(0),a),p=!1;for(let f=0;f<u;f++)a[f]===o&&(p=!0);if(!p)return!1}return c.length>0},i=[];for(let c of ww(r))for(let l of Rw(e,r.slice(c.start,c.end),n))s(r.slice(l.start+c.start,l.end+c.start))||i.push({...l,start:l.start+c.start,end:l.end+c.start});let d=[];for(let c of i){if(c.overlayIdx>=0&&n!==void 0){let y=n.entries[c.overlayIdx];d.push({surface:r.slice(c.start,c.end),start:c.start,end:c.end,pos:y.pos,pron:y.reading.replaceAll("\u2019",""),pronRaw:y.reading,accType:y.accentType,chainRule:y.chainRule==="*"?void 0:y.chainRule,isUnknown:!1});continue}if(c.entryIdx<0){d.push({surface:r.slice(c.start,c.end),start:c.start,end:c.end,pos:e.meta.posTable[e.unkPosId[c.unkIdx]],isUnknown:!0});continue}let l=c.entryIdx,u=e.unitIndex[l],p=e.unitIndex[l+1],f=e.meta.posTable[e.posId[l]],m=e.meta.chainRuleTable[e.chainRuleId[l]],g=c.start;for(let y=u;y<p;y++){let h=e.unitSurfLen[y];if(h===0&&y!==p-1)throw new Error(`\u8F9E\u66F8\u7834\u640D: \u975E\u6700\u7D42\u30E6\u30CB\u30C3\u30C8\u306E surfLen=0\uFF08\u8868\u5C64 ${r.slice(c.start,c.end)}\uFF09`);let b=h===0?c.end:g+h,k=e.unitAccType[y];d.push({surface:r.slice(g,b),start:g,end:b,pos:f,pron:e.unitPron(y),pronRaw:e.unitPronRaw(y),accType:k===YP?void 0:k,chainRule:m==="*"?void 0:m,chainFlag:y===u?void 0:!1,isUnknown:!1}),g=b}if(g!==c.end)throw new Error(`\u8F9E\u66F8\u7834\u640D: \u30E6\u30CB\u30C3\u30C8\u5206\u5272\u304C\u30CE\u30FC\u30C9\u8868\u5C64\u3092\u88AB\u8986\u3057\u306A\u3044\uFF08\u8868\u5C64 ${r.slice(c.start,c.end)}, \u5230\u9054 ${g-c.start}/${c.end-c.start}\uFF09`)}return d};var QP=/^(?:(?<pos>名詞|形容詞|助詞|特殊助動詞|動詞)%)?(?<accent>[FC][1-5]|P1|P2|P6|P14)?(?:@(?<add>[-0-9]+))?$/,Ew=new Map,Sl=e=>{let t=Ew.get(e);if(t!==void 0)return t;let n=XP(e);return Ew.set(e,n),n},XP=e=>{if(e===""||e==="*")return null;let t={};for(let n of e.split("/")){let r=QP.exec(n);if(!r||!r.groups)continue;let o={accentType:r.groups.accent??"none",addType:r.groups.add!==void 0?Number(r.groups.add):0};switch(r.groups.pos){case"\u52D5\u8A5E":t.doushi=o;break;case"\u52A9\u8A5E":t.joshi=o;break;case"\u5F62\u5BB9\u8A5E":t.keiyoushi=o;break;case"\u540D\u8A5E":t.meishi=o;break;case"\u7279\u6B8A\u52A9\u52D5\u8A5E":break;default:t.default=o;break}}return t},Ow=(e,t)=>{let n=t[0];return(n==="\u52D5\u8A5E"||n==="\u52A9\u52D5\u8A5E"?e.doushi:n==="\u52A9\u8A5E"?e.joshi:n==="\u5F62\u5BB9\u8A5E"?e.keiyoushi:n==="\u540D\u8A5E"?e.meishi:void 0)??e.default};var nn=e=>{let t=0;for(let n of e.moras)n.spec.pseudo||t++;return t},Bw=e=>e.moras.length===1&&e.moras[0].spec.pseudo==="touten";var wn=(e,t)=>{let n=new Set(t);return e.map((r,o)=>({spec:r,voiced:!n.has(o)}))};var Cw=e=>{let t=[];for(let n of e){if(n.isUnknown||n.pronRaw===void 0){t.push({surface:n.surface,pos:[...n.pos],moras:[],pronOrig:"",accent:0,chainRule:null,chainFlag:void 0,isUnknown:!0});continue}let r=n.pronRaw==="*"?[]:Fn(n.pronRaw);if(r.length>1)throw new Error(`\u8F9E\u66F8\u767A\u97F3\u5217\u304C\u5358\u4E00range\u3067\u306A\u3044: ${n.surface} / ${n.pronRaw}`);let o=r[0];t.push({surface:n.surface,pos:[...n.pos],moras:o===void 0?[]:wn(o.moras,o.devoiced),pronOrig:o===void 0?"":o.moras.map(a=>a.kana).join(""),accent:n.accType??0,chainRule:n.chainRule!==void 0?Sl(n.chainRule):null,chainFlag:n.chainFlag,isUnknown:!1})}return t};var kn=e=>e[0]==="\u540D\u8A5E",ar=e=>e[0]==="\u52D5\u8A5E",xi=e=>e[0]==="\u5F62\u5BB9\u8A5E",aa=e=>e[0]==="\u52A9\u8A5E",$n=e=>e[0]==="\u52A9\u52D5\u8A5E",_i=e=>e[0]==="\u8A18\u53F7",xl=e=>e[0]==="\u30D5\u30A3\u30E9\u30FC";var Tw=e=>e[0]==="\u63A5\u982D\u8A5E",Yf=e=>e[0]==="\u526F\u8A5E",Qf=e=>e[0]==="\u63A5\u7D9A\u8A5E",Xf=e=>e[0]==="\u9023\u4F53\u8A5E",Zf=e=>(e[0]==="\u540D\u8A5E"||e[0]==="\u52D5\u8A5E"||e[0]==="\u5F62\u5BB9\u8A5E")&&e[1]==="\u63A5\u5C3E",Jf=e=>e[0]==="\u540D\u8A5E"&&e[1]==="\u5F62\u5BB9\u52D5\u8A5E\u8A9E\u5E79",em=e=>e[0]==="\u540D\u8A5E"&&e[1]==="\u526F\u8A5E\u53EF\u80FD",Iw=e=>e[0]==="\u52D5\u8A5E"&&e[1]==="\u975E\u81EA\u7ACB",_l=e=>e[0]==="\u5F62\u5BB9\u8A5E"&&e[1]==="\u975E\u81EA\u7ACB",Nw=e=>e[0]==="\u52A9\u8A5E"&&e[1]==="\u63A5\u7D9A\u52A9\u8A5E",Gw=e=>e[0]==="\u540D\u8A5E"&&e[1]==="\u56FA\u6709\u540D\u8A5E"&&e[2]==="\u4EBA\u540D"&&e[3]==="\u59D3",Mw=e=>e[0]==="\u540D\u8A5E"&&e[1]==="\u56FA\u6709\u540D\u8A5E"&&e[2]==="\u4EBA\u540D"&&e[3]==="\u540D",ot=e=>(e[0]==="\u540D\u8A5E"||e[0]==="\u8A18\u53F7")&&e[1]==="\u6570",Al=e=>e[5].startsWith("\u9023\u7528"),Lw=e=>{if(e[0]!=="\u8A18\u53F7"){if(e[0]==="\u540D\u8A5E"&&e[1]==="\u6570"){e[0]="\u8A18\u53F7";return}if((e[0]==="\u526F\u8A5E"||e[0]==="\u540D\u8A5E")&&e[1]==="\u4E00\u822C"){e[0]="\u8A18\u53F7",e[1]="\u4E00\u822C";return}e[0]="\u8A18\u53F7",e[1]="*"}};var Fw=e=>{let t=[];for(let n of e){if(nn(n)!==0){t.push(n);continue}let r=Fn(n.surface);for(let o of r){let s={surface:n.surface.slice(o.start,o.end),pos:[...n.pos],moras:wn(o.moras,o.devoiced),pronOrig:o.moras.map(d=>d.kana).join(""),accent:0,chainRule:n.chainRule,chainFlag:n.chainFlag,isUnknown:n.isUnknown};nn(s)===0?s.moras.length===1&&s.moras[0].spec.pseudo==="touten"&&Lw(s.pos):s.pos=["\u30D5\u30A3\u30E9\u30FC","*","*","*",s.pos[4],s.pos[5]],s.moras.length>0&&t.push(s)}}t=t.filter(n=>n.moras.length>0);{let n,r=[];for(let o of t){if(xl(o.pos)&&_w(o.surface)){if(n!==void 0){n.surface+=o.surface,n.moras.push(...o.moras);continue}n=o}else n=void 0;r.push(o)}t=r}for(let n=0;n+1<t.length;n++){let r=t[n],o=t[n+1];o.moras.length===1&&o.moras[0].spec.kana==="\u30A6"&&!o.moras[0].spec.pseudo&&$n(o.pos)&&(ar(r.pos)||$n(r.pos))&&nn(r)>0&&(o.moras=wn([ZP],[]),o.accent=0),$n(r.pos)&&o.surface==="\uFF1F"&&(r.surface==="\u3067\u3059"?(r.moras=wn(Dw("\u30C7\u30B9"),[]),r.accent=1):r.surface==="\u307E\u3059"&&(r.moras=wn(Dw("\u30DE\u30B9"),[]),r.accent=1))}return t},ZP={kana:"\u30FC",consonant:"-",vowel:"long"},Dw=e=>{let t=Fn(e);if(t.length!==1||t[0].start!==0||t[0].end!==e.length)throw new Error(`\u5185\u90E8\u30A8\u30E9\u30FC: ${e} \u304C\u30E2\u30FC\u30E9\u5206\u5272\u3067\u304D\u306A\u3044`);return t[0].moras};var JP={Chi:"\u30C1",Fu:"\u30D5",Go:"\u30B4",Ha:"\u30CF",Hi:"\u30D2",Hya:"\u30D2\u30E3",I:"\u30A4",Ju:"\u30B8\u30E5",Ku:"\u30AF",Long:"\u30FC",Ni:"\u30CB",Re:"\u30EC",Ro:"\u30ED",Shi:"\u30B7",Ta:"\u30BF",To:"\u30C8",Xtsu:"\u30C3",Yo:"\u30E8"},ce=(e,t)=>{let n="";for(let r of e){let o=JP[r];if(o===void 0)throw new Error(`\u672A\u767B\u9332\u306E MoraEnum: ${r}`);n+=o}return{kana:n,accent:t}},e8=new Set(["\u5E74","\u5186","\u5E74\u9593","\u5E74\u751F","\u5E74\u4EE3","\u5E74\u5EA6","\u5E74\u7248","\u5E74\u4F59","\u5E74\u6765","\u3048\u3093"]),t8=new Map([["\u56DB",ce(["Yo"],0)]]),n8=new Set(["\u4EBA","\u4EBA\u6708","\u4EBA\u524D","\u4EBA\u7D44"]),r8=new Map([["\u56DB",ce(["Yo"],0)],["\u4E03",ce(["Shi","Chi"],1)]]),o8=new Set(["\u6642","\u6642\u9593","\u6642\u9650","\u6642\u534A"]),a8=new Map([["\u56DB",ce(["Yo"],0)],["\u4E03",ce(["Shi","Chi"],1)],["\u4E5D",ce(["Ku"],0)]]),s8=new Set(["\u65E5","\u65E5\u9593"]),i8=new Map([["\u4E03",ce(["Shi","Chi"],1)],["\u4E5D",ce(["Ku"],0)]]),d8=new Set(["\u6708"]),c8=new Map([["\u56DB",ce(["Shi"],0)],["\u4E03",ce(["Shi","Chi"],1)],["\u4E5D",ce(["Ku"],0)]]),l8=new Set([]),u8=new Map([["\u516D",ce(["Ro","Xtsu"],1)],["\u516B",ce(["Ha","Xtsu"],1)],["\u5341",ce(["Ju","Xtsu"],1)],["\u767E",ce(["Hya","Xtsu"],1)]]),p8=new Set(["\u500B","\u968E","\u5206","\u767A","\u672C","\u9262","\u53E3","\u5207\u308C","\u7BB1","\u304B\u6708","\u304B\u56FD","\u304B\u6240","\u304B\u6761","\u304B\u6751","\u304B\u5E74","\u30AB\u6708","\u30AB\u56FD","\u30AB\u5BFA","\u30AB\u6240","\u30AB\u6761","\u30AB\u6751","\u30AB\u5E97","\u30AB\u5E74","\u30B1\u6708","\u30B1\u56FD","\u30B1\u6240","\u30B1\u6761","\u30B1\u6751","\u30B1\u5E74","\u30F5\u6708","\u30F5\u56FD","\u30F5\u6240","\u30F5\u6761","\u30F5\u6751","\u30F5\u5E74","\u30F6\u6708","\u30F6\u56FD","\u30F6\u6240","\u30F6\u6761","\u30F6\u6751","\u30F6\u5E74","\u500B\u6708","\u500B\u53E3","\u500B\u56FD","\u500B\u6761","\u500B\u5E74","\u7B87\u6708","\u7B87\u56FD","\u7B87\u6240","\u7B87\u6761","\u7B87\u5E74","\u304B\u3051","\u304F\u3060\u308A","\u3051\u305F","\u4FA1","\u8AB2","\u753B","\u56DE","\u56DE\u5FCC","\u56DE\u751F","\u56DE\u6226","\u56DE\u7DDA","\u56DE\u5206","\u6D77\u91CC","\u30AB\u30A4\u30EA","\u6D6C","\u89D2","\u682A","\u51A0","\u5DFB","\u7F36","\u8CAB","\u8CAB\u76EE","\u9593","\u57FA","\u671F","\u671F\u751F","\u6A5F","\u6C17\u5727","\u5B63","\u9A0E","\u5BA2","\u811A","\u7403","\u7D1A","\u6A4B","\u5C40","\u66F2","\u6975","\u91CD\u306D","\u65A4","\u91D1","\u53E5","\u533A","\u8EAF","\u8A08","\u6841","\u30B1\u30BF","\u6821","\u6E2F","\u9805","\u7D44","\u4EF6","\u8ED2","\u8A00","\u6238","\u6E56","\u5149\u5E74","\u77F3","\u3074\u304D","\u307A\u3093","\u6CE2","\u6D3E","\u6557","\u676F","\u62CD","\u6CCA","\u7248","\u72AF","\u73ED","\u5339","\u758B","\u7B46","\u4FF5","\u7968","\u54C1","\u5206\u9593","\u5206\u76EE","\u7247","\u7BC7","\u7DE8","\u8FBA","\u904D","\u6B69","\u5831","\u65B9","\u6CD5","\u672C\u7ACB\u3066","\u982D\u8EAB"]),f8=new Map([["\u4E00",ce(["I","Xtsu"],1)],["\u516D",ce(["Ro","Xtsu"],1)],["\u516B",ce(["Ha","Xtsu"],1)],["\u5341",ce(["Ju","Xtsu"],1)],["\u767E",ce(["Hya","Xtsu"],1)]]),m8=new Set(["\uFF0E","\u30FB","\u624D","\u982D","\u7740","\u8DB3","\u5C3A","\u576A","\u901A\u308A","\u30BB\u30F3\u30C1","\u30B7\u30FC\u30B7\u30FC","\uFF23\uFF23","\uFF43\uFF43","\uFF43\uFF4D","\u30B5\u30A4\u30AF\u30EB","\u30B5\u30F3\u30C1\u30FC\u30E0","\u30B7\u30FC\u30BA\u30F3","\u30B7\u30FC\u30C8","\u30B7\u30EA\u30F3\u30B0","\u30B7\u30F3\u30AC\u30DD\u30FC\u30EB\u30C9\u30EB","\u30B9\u30A4\u30B9\u30D5\u30E9\u30F3","\u30B9\u30A6\u30A7\u30FC\u30C7\u30F3\u30AF\u30ED\u30FC\u30CD","\u30B9\u30AF\u30EC","\u30BB\u30C3\u30C8","\u30BB\u30F3\u30C8","\u30BD\u30EB","\u30BE\u30FC\u30F3","\u7CCE","\u7AFF","\u5DEE","\u5DEE\u3057","\u6B73","\u6B73\u5150","\u4F5C","\u518A","\u5237","\u76BF","\u68F9","\u8258","\u5B50","\u8996","\u5F0F","\u5931","\u5BA4","\u5C04","\u793E","\u52FA","\u7A2E","\u9996","\u5468","\u5468\u5FCC","\u5468\u5E74","\u5DDE","\u9031","\u9031\u9593","\u96C6","\u5BBF","\u6240","\u52DD","\u5347","\u5E8A","\u7AE0","\u8272","\u98DF","\u89AA\u7B49","\u9032","\u9032\u6570","\u54C1","\u3059\u3058","\u305D\u3046","\u305D\u308D\u3044","\u7B4B","\u6570","\u5BF8","\u4E16","\u96BB","\u5E2D","\u77F3","\u7BC0","\u6226","\u7DDA","\u9078","\u92AD","\u5C64","\u76F8","\u63C3","\u305F\u3073","\u3064\u304B\u307F","\u3064\u304C\u3044","\u3064\u3076","\u3064\u307E\u307F","\u3064\u6298","\u3064\u6298\u308A","\u3068\u304A\u308A","\u3068\u304D","\u3068\u3053\u308D","\u3068\u305B","\u7389","\u6708","\u624B","\u675F","\u7D9A\u304D","\u4F53","\u5BFE","\u5353","\u6A3D","\u53CD","\u4E01","\u4E01\u76EE","\u9CE5","\u901A","\u63B4\u307F","\u8247","\u6EF4","\u5E97","\u8EE2","\u70B9","\u6597","\u68DF","\u76D7","\u706F","\u7B49","\u7B49\u5E2D","\u7B49\u5730","\u7B49\u5206","\u7B54","\u5F97","\u5678","\u7C92","\u7A2E\u985E","\u6B73\u99AC","\u4E16\u7D00","\u8ECA\u7A2E"]),g8=new Map([["\u4E00",ce(["I","Xtsu"],1)],["\u516B",ce(["Ha","Xtsu"],1)],["\u5341",ce(["Ju","Xtsu"],1)]]),h8=new Set(["\u30AD\u30ED","\u30AB\u30ED\u30EA\u30FC","\uFF43\uFF41\uFF4C","\uFF4B\uFF42","\uFF4B\uFF47","\uFF4B\uFF4C","\uFF4B\uFF4D","\uFF4B\uFF54","\uFF4B\uFF57","\uFF4B\u30B0\u30E9\u30E0","\uFF4B\u30D0\u30A4\u30C8","\uFF4B\u30D8\u30EB\u30C4","\uFF4B\u30E1\u30FC\u30C8\u30EB","\uFF4B\u30EA\u30C3\u30C8\u30EB","\uFF4B\u30EF\u30C3\u30C8","\u30AB\u30CA\u30C0\u30C9\u30EB","\u30AB\u30E9\u30C3\u30C8","\u30AC\u30ED\u30F3","\u30AD\u30E5\u30EA\u30FC","\u30AD\u30ED\u30AB\u30ED\u30EA\u30FC","\u30AD\u30ED\u30B0\u30E9\u30E0","\u30AD\u30ED\u30C8\u30F3","\u30AD\u30ED\u30D0\u30A4\u30C8","\u30AD\u30ED\u30D8\u30EB\u30C4","\u30AD\u30ED\u30E1\u30FC\u30C8\u30EB","\u30AD\u30ED\u30EA\u30C3\u30C8\u30EB","\u30AD\u30ED\u30EF\u30C3\u30C8","\u30AD\u30ED\u30EF\u30C3\u30C8\u6642","\u30AF\u30E9\u30B9","\u30AF\u30ED\u30FC\u30CA","\u30AF\u30ED\u30FC\u30CD","\u30B0\u30A1\u30E9\u30CB","\u30B1\u30FC\u30B9","\u30B3\u30FC\u30B9","\u7C81"]),y8=new Map([["\u516D",ce(["Ro","Xtsu"],1)],["\u5341",ce(["Ju","Xtsu"],1)],["\u767E",ce(["Hya","Xtsu"],1)]]),b8=new Set(["\u30C8\u30F3","\uFF54","\u30BF\u30EB","\u30C6\u30E9","\u30C8\u30E9\u30A4"]),w8=new Map([["\u4E00",ce(["I","Xtsu"],1)],["\u5341",ce(["Ju","Xtsu"],1)]]),k8=new Set(["\u623F","\u67F1","\uFF05","\u30DD\u30F3\u30C9","\uFF50\uFF41","\uFF50\uFF50\uFF4D","\u30D1\u30FC\u30BB\u30F3\u30C8","\u30D1\u30FC\u30DF\u30EB","\u30D1\u30B9\u30AB\u30EB","\u30D1\u30C3\u30AF","\u30D1\u30C3\u30C8","\u30D4\u30FC\u30D4\u30FC\u30A8\u30E0","\u30D4\u30B3","\u30DA\u30FC\u30B8","\u9801","\u30DA\u30A2","\u30DA\u30BB\u30BF","\u30DA\u30BD","\u30DA\u30CB\u30FC","\u30DA\u30CB\u30D2","\u30DA\u30F3\u30B9","\u30DD\u30A4\u30F3\u30C8","\u632F\u308A","\u91DD","\u888B","\u5F35\u308A","\u5E73\u7C73","\u5E73\u65B9\u30AD\u30ED","\u5E73\u65B9\u30AD\u30ED\u30E1\u30FC\u30C8\u30EB","\u5E73\u65B9\u30BB\u30F3\u30C1\u30E1\u30FC\u30C8\u30EB","\u5E73\u65B9\u30E1\u30FC\u30C8\u30EB","\u54C1\u76EE"]),$8=new Map([["\u5341",ce(["Ju","Xtsu"],1)]]),Ww=[{keys:e8,table:t8},{keys:n8,table:r8},{keys:o8,table:a8},{keys:s8,table:i8},{keys:d8,table:c8},{keys:l8,table:u8},{keys:p8,table:f8},{keys:m8,table:g8},{keys:h8,table:y8},{keys:b8,table:w8},{keys:k8,table:$8}],v8=new Set(["\u5206","\u7248","\u6557","\u767A","\u62CD","\u9262","\u6CE2","\u6D3E","\u6CCA","\u72AF","\u73ED","\u54C1","\u5206\u9593","\u5206\u76EE","\u7247","\u7BC7","\u7DE8","\u8FBA","\u904D","\u6B69","\u5831","\u65B9"]),S8=new Map([["\u4E00","semivoiced"],["\u4E09","semivoiced"],["\u56DB","semivoiced"],["\u516D","semivoiced"],["\u516B","semivoiced"],["\u5341","semivoiced"],["\u767E","semivoiced"],["\u5343","semivoiced"],["\u4E07","semivoiced"],["\u4F55","semivoiced"]]),x8=new Set(["\u672C","\u5339","\u758B","\u7968","\u4FF5","\u7BB1","\u672C\u7ACB\u3066","\u676F","\u91DD","\u67F1"]),_8=new Map([["\u4E00","semivoiced"],["\u4E09","voiced"],["\u516D","semivoiced"],["\u516B","semivoiced"],["\u5341","semivoiced"],["\u767E","semivoiced"],["\u5343","voiced"],["\u4E07","voiced"],["\u4F55","voiced"]]),A8=new Set([]),R8=new Map([["\u4E09","voiced"],["\u516D","semivoiced"],["\u516B","semivoiced"],["\u5341","semivoiced"],["\u767E","semivoiced"],["\u5343","voiced"],["\u4E07","voiced"],["\u4F55","voiced"]]),P8=new Set(["\u8ED2","\u77F3","\u8DB3","\u5C3A","\u304B\u3051","\u91CD\u306D","\u4EF6","\u52FA"]),E8=new Map([["\u4E09","voiced"],["\u5343","voiced"],["\u4E07","voiced"]]),O8=new Set(["\u968E"]),B8=new Map([["\u4E09","voiced"]]),Uw=[{keys:v8,table:S8},{keys:x8,table:_8},{keys:A8,table:R8},{keys:P8,table:E8},{keys:O8,table:B8}],jw=[{surface:"\u68DF",prons:new Set(["\u30E0\u30CD"])},{surface:"\u304B\u3051",prons:new Set(["\u30AB\u30B1"])},{surface:"\u304F\u3060\u308A",prons:new Set(["\u30AF\u30C0\u30EA"])},{surface:"\u3051\u305F",prons:new Set(["\u30B1\u30BF"])},{surface:"\u3059\u3058",prons:new Set(["\u30B9\u30B8"])},{surface:"\u305D\u308D\u3044",prons:new Set(["\u30BD\u30ED\u30A4"])},{surface:"\u305F\u3073",prons:new Set(["\u30BF\u30D3"])},{surface:"\u3064\u304B\u307F",prons:new Set(["\u30C4\u30AB\u30DF"])},{surface:"\u3064\u304C\u3044",prons:new Set(["\u30C4\u30AC\u30A4"])},{surface:"\u3064\u307E\u307F",prons:new Set(["\u30C4\u30DE\u30DF"])},{surface:"\u3068\u304A\u308A",prons:new Set(["\u30C8\u30FC\u30EA"])},{surface:"\u3068\u3053\u308D",prons:new Set(["\u30C8\u30B3\u30ED"])},{surface:"\u3068\u305B",prons:new Set(["\u30C8\u30BB"])},{surface:"\u307E\u308F\u308A",prons:new Set(["\u30DE\u30EF\u30EA"])},{surface:"\u30B7\u30FC\u30BA\u30F3",prons:new Set(["\u30B7\u30FC\u30BA\u30F3"])},{surface:"\u30BB\u30C3\u30C8",prons:new Set(["\u30BB\u30C3\u30C8"])},{surface:"\u63E1\u308A",prons:new Set(["\u30CB\u30AE\u30EA"])},{surface:"\u56DE\u308A",prons:new Set(["\u30DE\u30EF\u30EA"])},{surface:"\u682A",prons:new Set(["\u30AB\u30D6"])},{surface:"\u7AFF",prons:new Set(["\u30B5\u30AA"])},{surface:"\u7B4B",prons:new Set(["\u30B9\u30B8"])},{surface:"\u6841",prons:new Set(["\u30B1\u30BF"])},{surface:"\u30B1\u30BF",prons:new Set(["\u30B1\u30BF"])},{surface:"\u6708",prons:new Set(["\u30C4\u30AD"])},{surface:"\u8A00",prons:new Set(["\u30B3\u30C8"])},{surface:"\u53E3",prons:new Set(["\u30AF\u30C1"])},{surface:"\u5DEE\u3057",prons:new Set(["\u30B5\u30B7"])},{surface:"\u76BF",prons:new Set(["\u30B5\u30E9"])},{surface:"\u5C71",prons:new Set(["\u30E4\u30DE"])},{surface:"\u52FA",prons:new Set(["\u30B7\u30E3\u30AF"])},{surface:"\u5C3A",prons:new Set(["\u30B7\u30E3\u30AF"])},{surface:"\u91CD\u306D",prons:new Set(["\u30AB\u30B5\u30CD","\u30AC\u30B5\u30CD"])},{surface:"\u632F\u308A",prons:new Set(["\u30D5\u30EA"])},{surface:"\u91DD",prons:new Set(["\u30CF\u30EA"])},{surface:"\u5207\u308C",prons:new Set(["\u30AD\u30EC"])},{surface:"\u675F",prons:new Set(["\u30BF\u30D0"])},{surface:"\u7D9A\u304D",prons:new Set(["\u30C4\u30C5\u30AD"])},{surface:"\u63C3",prons:new Set(["\u30BD\u30ED\u30A4"])},{surface:"\u888B",prons:new Set(["\u30D5\u30AF\u30ED"])},{surface:"\u67F1",prons:new Set(["\u30CF\u30B7\u30E9"])},{surface:"\u5F35\u308A",prons:new Set(["\u30CF\u30EA"])},{surface:"\u901A\u308A",prons:new Set(["\u30C8\u30FC\u30EA"])},{surface:"\u63B4\u307F",prons:new Set(["\u30C4\u30AB\u30DF"])},{surface:"\u576A",prons:new Set(["\u30C4\u30DC"])},{surface:"\u7BB1",prons:new Set(["\u30CF\u30B3"])},{surface:"\u9262",prons:new Set(["\u30CF\u30C1"])},{surface:"\u6669",prons:new Set(["\u30D0\u30F3"])},{surface:"\u54C1",prons:new Set(["\u30B7\u30CA"])},{surface:"\u74F6",prons:new Set(["\u30D3\u30F3"])},{surface:"\u5206\u3051",prons:new Set(["\u30EF\u30B1"])},{surface:"\u5E55",prons:new Set(["\u30DE\u30AF"])},{surface:"\u591C",prons:new Set(["\u30E4","\u30E8"])},{surface:"\u7C92",prons:new Set(["\u30C4\u30D6"])},{surface:"\u67A0",prons:new Set(["\u30EF\u30AF"])},{surface:"\u68F9",prons:new Set(["\u30B5\u30AA"])},{surface:"\u3064\u6298",prons:new Set(["\u30C4\u30AA\u30EA"])},{surface:"\u3064\u6298\u308A",prons:new Set(["\u30C4\u30AA\u30EA"])},{surface:"\u3064\u3076",prons:new Set(["\u30C4\u30D6"])},{surface:"\u3068\u304D",prons:new Set(["\u30C8\u30AD"])}],zw=new Map([["\u4E00",ce(["Hi","To"],0)],["\u4E8C",ce(["Fu","Ta"],0)]]),tm=new Set(["\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94","\u516D","\u4E03","\u516B","\u4E5D","\u4F55","\u5E7E","\u6570"]),nm=new Set(["\u5341","\u767E","\u5343","\u4E07","\u5104","\u5146","\u4EAC","\u5793","\u{25771}","\u7A63","\u6E9D","\u6F97","\u6B63","\u8F09","\u6975","\u6052\u6CB3\u6C99","\u963F\u50E7\u7947","\u90A3\u7531\u4ED6","\u4E0D\u53EF\u601D\u8B70","\u7121\u91CF\u5927\u6570"]),C8=new Set(["\u767E","\u5343"]),T8=new Map([["\u4E09","voiced"],["\u516D","semivoiced"],["\u516B","semivoiced"],["\u4F55","voiced"]]),I8=new Set(["\u767E"]),N8=new Map([["\u516D",ce(["Ro","Xtsu"],0)],["\u516B",ce(["Ha","Xtsu"],0)]]),G8=new Set(["\u5343","\u5146"]),M8=new Map([["\u4E00",ce(["I","Xtsu"],0)],["\u516B",ce(["Ha","Xtsu"],0)],["\u5341",ce(["Ju","Xtsu"],1)]]),qw=[{keys:I8,table:N8},{keys:G8,table:M8}],Kw=[{keys:C8,table:T8}],L8=new Set(["\u4EBA"]),D8=new Map([["\u4E00","\u4E00\u4EBA,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u4E00\u4EBA,\u30D2\u30C8\u30EA,\u30D2\u30C8\u30EA,2/3,*"],["\u4E8C","\u4E8C\u4EBA,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u4E8C\u4EBA,\u30D5\u30BF\u30EA,\u30D5\u30BF\u30EA,3/3,*"]]),F8=new Set(["\u65E5"]),W8=new Map([["\u4E00","\u4E00\u65E5,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u4E00\u65E5,\u30A4\u30C1\u30CB\u30C1,\u30A4\u30C1\u30CB\u30C1,4/4,*"],["\u4E8C","\u4E8C\u65E5,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u4E8C\u65E5,\u30D5\u30C4\u30AB,\u30D5\u30C4\u30AB,0/3,*"],["\u4E09","\u4E09\u65E5,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u4E09\u65E5,\u30DF\u30C3\u30AB,\u30DF\u30C3\u30AB,0/3,*"],["\u56DB","\u56DB\u65E5,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u56DB\u65E5,\u30E8\u30C3\u30AB,\u30E8\u30C3\u30AB,0/3,*"],["\u4E94","\u4E94\u65E5,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u4E94\u65E5,\u30A4\u30C4\u30AB,\u30A4\u30C4\u30AB,0/3,*"],["\u516D","\u516D\u65E5,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u516D\u65E5,\u30E0\u30A4\u30AB,\u30E0\u30A4\u30AB,0/3,*"],["\u4E03","\u4E03\u65E5,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u4E03\u65E5,\u30CA\u30CE\u30AB,\u30CA\u30CE\u30AB,0/3,*"],["\u516B","\u516B\u65E5,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u516B\u65E5,\u30E8\u30A6\u30AB,\u30E8\u30FC\u30AB,0/3,*"],["\u4E5D","\u4E5D\u65E5,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u4E5D\u65E5,\u30B3\u30B3\u30CE\u30AB,\u30B3\u30B3\u30CE\u30AB,0/4,*"],["\u5341","\u5341\u65E5,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u5341\u65E5,\u30C8\u30A6\u30AB,\u30C8\u30FC\u30AB,0/3,*"]]),U8=new Set(["\u65E5\u9593"]),j8=new Map([["\u4E00","\u4E00\u65E5\u9593,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u4E00\u65E5\u9593,\u30A4\u30C1\u30CB\u30C1\u30AB\u30F3,\u30A4\u30C1\u30CB\u30C1\u30AB\u30F3,4/6,*"],["\u4E8C","\u4E8C\u65E5\u9593,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u4E8C\u65E5,\u30D5\u30C4\u30AB\u30AB\u30F3,\u30D5\u30C4\u30AB\u30AB\u30F3,3/5,*"],["\u4E09","\u4E09\u65E5\u9593,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u4E09\u65E5,\u30DF\u30C3\u30AB\u30AB\u30F3,\u30DF\u30C3\u30AB\u30AB\u30F3,3/5,*"],["\u56DB","\u56DB\u65E5\u9593,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u56DB\u65E5,\u30E8\u30C3\u30AB\u30AB\u30F3,\u30E8\u30C3\u30AB\u30AB\u30F3,3/5,*"],["\u4E94","\u4E94\u65E5\u9593,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u4E94\u65E5,\u30A4\u30C4\u30AB\u30AB\u30F3,\u30A4\u30C4\u30AB\u30AB\u30F3,3/5,*"],["\u516D","\u516D\u65E5\u9593,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u516D\u65E5,\u30E0\u30A4\u30AB\u30AB\u30F3,\u30E0\u30A4\u30AB\u30AB\u30F3,3/5,*"],["\u4E03","\u4E03\u65E5\u9593,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u4E03\u65E5,\u30CA\u30CE\u30AB\u30AB\u30F3,\u30CA\u30CE\u30AB\u30AB\u30F3,3/5,*"],["\u516B","\u516B\u65E5\u9593,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u516B\u65E5,\u30E8\u30A6\u30AB\u30AB\u30F3,\u30E8\u30FC\u30AB\u30AB\u30F3,3/5,*"],["\u4E5D","\u4E5D\u65E5\u9593,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u4E5D\u65E5,\u30B3\u30B3\u30CE\u30AB\u30AB\u30F3,\u30B3\u30B3\u30CE\u30AB\u30AB\u30F3,4/6,*"],["\u5341","\u5341\u65E5\u9593,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u5341\u65E5,\u30C8\u30A6\u30AB\u30AB\u30F3,\u30C8\u30FC\u30AB\u30AB\u30F3,3/5,*"]]),Vw=[{keys:L8,table:D8},{keys:F8,table:W8},{keys:U8,table:j8}],Hw=new Map([["\uFF10","\uFF10,\u540D\u8A5E,\u6570,*,*,*,*,\uFF10,\u30BC\u30ED,\u30BC\u30ED,1/2,C3"],["\uFF11","\uFF11,\u540D\u8A5E,\u6570,*,*,*,*,\uFF11,\u30A4\u30C1,\u30A4\u30C1,2/2,C3"],["\uFF12","\uFF12,\u540D\u8A5E,\u6570,*,*,*,*,\uFF12,\u30CB,\u30CB,1/1,C3"],["\uFF13","\uFF13,\u540D\u8A5E,\u6570,*,*,*,*,\uFF13,\u30B5\u30F3,\u30B5\u30F3,0/2,C3"],["\uFF14","\uFF14,\u540D\u8A5E,\u6570,*,*,*,*,\uFF14,\u30E8\u30F3,\u30E8\u30F3,1/2,C1"],["\uFF15","\uFF15,\u540D\u8A5E,\u6570,*,*,*,*,\uFF15,\u30B4,\u30B4,1/1,C3"],["\uFF16","\uFF16,\u540D\u8A5E,\u6570,*,*,*,*,\uFF16,\u30ED\u30AF,\u30ED\u30AF,2/2,C3"],["\uFF17","\uFF17,\u540D\u8A5E,\u6570,*,*,*,*,\uFF17,\u30CA\u30CA,\u30CA\u30CA,1/2,C3"],["\uFF18","\uFF18,\u540D\u8A5E,\u6570,*,*,*,*,\uFF18,\u30CF\u30C1,\u30CF\u30C1,2/2,C3"],["\uFF19","\uFF19,\u540D\u8A5E,\u6570,*,*,*,*,\uFF19,\u30AD\u30E5\u30A6,\u30AD\u30E5\u30FC,1/2,C3"]]),Yw=new Map([["\u25CB","\u3007"],["\uFF11","\u4E00"],["\uFF12","\u4E8C"],["\uFF13","\u4E09"],["\uFF14","\u56DB"],["\uFF15","\u4E94"],["\uFF16","\u516D"],["\uFF17","\u4E03"],["\uFF18","\u516B"],["\uFF19","\u4E5D"],["\u4E00","\u4E00"],["\u4E8C","\u4E8C"],["\u4E09","\u4E09"],["\u56DB","\u56DB"],["\u4E94","\u4E94"],["\u516D","\u516D"],["\u4E03","\u4E03"],["\u516B","\u516B"],["\u4E5D","\u4E5D"],["\u3044\u3061","\u4E00"],["\u306B","\u4E8C"],["\u3055\u3093","\u4E09"],["\u3088\u3093","\u56DB"],["\u3054","\u4E94"],["\u308D\u304F","\u516D"],["\u306A\u306A","\u4E03"],["\u306F\u3061","\u516B"],["\u304D\u3085\u3046","\u4E5D"],["\u3007","\u3007"],["\uFF10","\uFF10"],["\u58F1","\u4E00"],["\u5F10","\u4E8C"],["\u8CB3","\u4E8C"],["\u30CB","\u4E8C"],["\u53C2","\u4E09"],["\u3057","\u56DB"],["\u3057\u3061","\u4E03"],["\u304F","\u4E5D"]]),rm=["","\u5341,\u540D\u8A5E,\u6570,*,*,*,*,\u5341,\u30B8\u30E5\u30A6,\u30B8\u30E5\u30FC,1/2,*","\u767E,\u540D\u8A5E,\u6570,*,*,*,*,\u767E,\u30D2\u30E3\u30AF,\u30D2\u30E3\u30AF,2/2,*","\u5343,\u540D\u8A5E,\u6570,*,*,*,*,\u5343,\u30BB\u30F3,\u30BB\u30F3,1/2,*"],om=["","\u4E07,\u540D\u8A5E,\u6570,*,*,*,*,\u4E07,\u30DE\u30F3,\u30DE\u30F3,1/2,*","\u5104,\u540D\u8A5E,\u6570,*,*,*,*,\u5104,\u30AA\u30AF,\u30AA\u30AF,1/2,*","\u5146,\u540D\u8A5E,\u6570,*,*,*,*,\u5146,\u30C1\u30E7\u30A6,\u30C1\u30E7\u30FC,1/2,C3","\u4EAC,\u540D\u8A5E,\u6570,*,*,*,*,\u4EAC,\u30B1\u30A4,\u30B1\u30FC,1/2,*","\u5793,\u540D\u8A5E,\u6570,*,*,*,*,\u5793,\u30AC\u30A4,\u30AC\u30A4,1/2,*","\u{25771},\u540D\u8A5E,\u6570,*,*,*,*,\u{25771},\u30B8\u30E7,\u30B8\u30E7,1/1,*","\u7A63,\u540D\u8A5E,\u6570,*,*,*,*,\u7A63,\u30B8\u30E7\u30A6,\u30B8\u30E7\u30FC,1/2,*","\u6E9D,\u540D\u8A5E,\u6570,*,*,*,*,\u6E9D,\u30B3\u30A6,\u30B3\u30A6,1/2,*","\u6F97,\u540D\u8A5E,\u6570,*,*,*,*,\u6F97,\u30AB\u30F3,\u30AB\u30F3,1/2,*","\u6B63,\u540D\u8A5E,\u6570,*,*,*,*,\u6B63,\u30BB\u30A4,\u30BB\u30FC,1/2,*","\u8F09,\u540D\u8A5E,\u6570,*,*,*,*,\u8F09,\u30B5\u30A4,\u30B5\u30A4,1/2,*","\u6975,\u540D\u8A5E,\u6570,*,*,*,*,\u6975,\u30B4\u30AF,\u30B4\u30AF,1/2,*","\u6052\u6CB3\u6C99,\u540D\u8A5E,\u6570,*,*,*,*,\u6052\u6CB3\u6C99,\u30B4\u30A6\u30AC\u30B7\u30E3,\u30B4\u30A6\u30AC\u30B7\u30E3,1/4,*","\u963F\u50E7\u7947,\u540D\u8A5E,\u6570,*,*,*,*,\u963F\u50E7\u7947,\u30A2\u30BD\u30A6\u30AE,\u30A2\u30BD\u30FC\u30AE,2/4,*","\u90A3\u7531\u4ED6,\u540D\u8A5E,\u6570,*,*,*,*,\u90A3\u7531\u4ED6,\u30CA\u30E6\u30BF,\u30CA\u30E6\u30BF,1/3,*","\u4E0D\u53EF\u601D\u8B70,\u540D\u8A5E,\u6570,*,*,*,*,\u4E0D\u53EF\u601D\u8B70,\u30D5\u30AB\u30B7\u30AE,\u30D5\u30AB\u30B7\u30AE,2/4,*","\u7121\u91CF\u5927\u6570,\u540D\u8A5E,\u6570,*,*,*,*,\u7121\u91CF\u5927\u6570,\u30E0\u30EA\u30E7\u30A6\u30BF\u30A4\u30B9\u30A6,\u30E0\u30EA\u30E7\u30FC\u30BF\u30A4\u30B9\u30FC,6/7,*"],Qw=new Map([["\u30AB","\u30AC"],["\u30AD","\u30AE"],["\u30AF","\u30B0"],["\u30B1","\u30B2"],["\u30B3","\u30B4"],["\u30AD\u30E3","\u30AE\u30E3"],["\u30AD\u30E5","\u30AE\u30E5"],["\u30AD\u30E7","\u30AE\u30E7"],["\u30AD\u30A7","\u30AE\u30A7"],["\u30B5","\u30B6"],["\u30B7","\u30B8"],["\u30B9","\u30BA"],["\u30BB","\u30BC"],["\u30BD","\u30BE"],["\u30B9\u30A3","\u30BA\u30A3"],["\u30B7\u30E3","\u30B8\u30E3"],["\u30B7\u30E5","\u30B8\u30E5"],["\u30B7\u30E7","\u30B8\u30E7"],["\u30B7\u30A7","\u30B8\u30A7"],["\u30BF","\u30C0"],["\u30C1","\u30C2"],["\u30C4","\u30C5"],["\u30C6","\u30C7"],["\u30C8","\u30C9"],["\u30C6\u30E3","\u30C7\u30E3"],["\u30C6\u30A3","\u30C7\u30A3"],["\u30C6\u30E5","\u30C7\u30E5"],["\u30C8\u30A5","\u30C9\u30A5"],["\u30C6\u30E7","\u30C7\u30E7"],["\u30CF","\u30D0"],["\u30D2","\u30D3"],["\u30D5","\u30D6"],["\u30D8","\u30D9"],["\u30DB","\u30DC"],["\u30D2\u30E3","\u30D3\u30E3"],["\u30D2\u30E5","\u30D3\u30E5"],["\u30D2\u30A7","\u30D3\u30A7"],["\u30D2\u30E7","\u30D3\u30E7"]]),Xw=new Map([["\u30CF","\u30D1"],["\u30D2","\u30D4"],["\u30D5","\u30D7"],["\u30D8","\u30DA"],["\u30DB","\u30DD"],["\u30D2\u30E3","\u30D4\u30E3"],["\u30D2\u30E5","\u30D4\u30E5"],["\u30D2\u30A7","\u30D4\u30A7"],["\u30D2\u30E7","\u30D4\u30E7"]]);var lt=e=>{let t=e.split(",");if(t.length<12||t.length>13)throw new Error(`\u30EB\u30FC\u30EB\u884C\u306E\u5217\u6570\u304C\u4E0D\u6B63: ${e}`);let n=t[9],r=t[10].split("/")[0],o=r==="*"||r===""?0:Number(r);if(!Number.isInteger(o))throw new Error(`\u30EB\u30FC\u30EB\u884C\u306E\u6838\u304C\u4E0D\u6B63: ${e}`);let a=n==="*"?[]:Fn(n);if(a.length>1)throw new Error(`\u30EB\u30FC\u30EB\u884C\u306E\u767A\u97F3\u304C\u5358\u4E00range\u3067\u306A\u3044: ${e}`);let s=t[12]==="1"?!0:t[12]==="0"?!1:void 0;return{surface:t[0],pos:[t[1],t[2],t[3],t[4],t[5],t[6]],moras:a.length===1?wn(a[0].moras,a[0].devoiced):[],pronOrig:a.length===1?a[0].moras.map(i=>i.kana).join(""):"",accent:o,chainRule:Sl(t[11]??"*"),chainFlag:s,isUnknown:!1}},bt=e=>{e.surface="",e.moras=[],e.pronOrig="",e.accent=0,e.chainRule=null,e.chainFlag=void 0,e.pos=["*","*","*","*","*","*"]},sr=(e,t,n)=>{let r=Fn(t);if(r.length!==1)throw new Error(`\u5185\u90E8\u30A8\u30E9\u30FC: ${t} \u304C\u30E2\u30FC\u30E9\u5206\u5272\u3067\u304D\u306A\u3044`);e.moras=wn(r[0].moras,r[0].devoiced),e.accent=n};var Zw=new Set(["\u2015","\u2212","\u2010","\u2014","\uFF0D"]),Jw=e=>e==="\uFF0E"||e==="\u30FB",z8=e=>e.pos[0]==="\u63A5\u982D\u8A5E"&&e.pos[1]==="\u6570\u63A5\u7D9A",ek=e=>e.pos[0]==="\u540D\u8A5E"&&e.pos[1]==="\u526F\u8A5E\u53EF\u80FD",tk=e=>e.pos[0]==="\u540D\u8A5E"&&e.pos[1]==="\u63A5\u5C3E"&&e.pos[2]==="\u52A9\u6570\u8A5E",q8=(e,t,n)=>{let r=0;if(t>0){let o=e[t-1];z8(o)?r+=2:(ek(o)||tk(o))&&(r+=1);let a=t>1?e[t-2]:void 0,s=a!==void 0&&ot(a.pos);Jw(o.surface)?s&&(r-=5):(Zw.has(o.surface)||o.surface==="\uFF08"&&s||o.surface==="\uFF09"||o.surface==="\u756A\u53F7")&&(r-=2),a!==void 0&&a.surface==="\u756A\u53F7"&&(r-=2)}if(n+1<e.length){let o=e[n+1];if((ek(o)||tk(o))&&(r+=2),Zw.has(o.surface))r-=2;else if(o.surface==="\uFF08")r-=2;else if(o.surface==="\uFF09"){let a=e[n+2];a!==void 0&&ot(a.pos)&&(r-=2)}else o.surface==="\u756A\u53F7"?r-=2:Jw(o.surface)&&(r+=4)}return r},K8=e=>{switch(e){case"\u4E00":return{kind:"digit",value:1};case"\u4E8C":return{kind:"digit",value:2};case"\u4E09":return{kind:"digit",value:3};case"\u56DB":return{kind:"digit",value:4};case"\u4E94":return{kind:"digit",value:5};case"\u516D":return{kind:"digit",value:6};case"\u4E03":return{kind:"digit",value:7};case"\u516B":return{kind:"digit",value:8};case"\u4E5D":return{kind:"digit",value:9};case"\u3007":case"\uFF10":return{kind:"digit",value:0};case"\uFF0C":return{kind:"comma"};default:return}},V8=e=>{let t=[],n=0,r=[],o=!1,a=()=>{for(;r.length>0&&r[r.length-1].kind!=="digit";)r.pop();r.length>0&&t.push(...Y8(n,r)),r=[]};e.forEach((s,i)=>{!o&&r.length>0&&a();let d=K8(s.surface);if(d===void 0){o=!1;return}if(!o)if(d.kind==="digit")n=i,o=!0;else return;r.push(d)}),a();for(let s of t)s.isNumericalReading===void 0&&(s.isNumericalReading=q8(e,s.start,s.end)>=0);return t},nk=e=>e.length>0&&e[0].kind==="digit"&&e[0].value===0,H8=e=>{let t=0;for(let n=0;n<e.length;n++){let r=e[e.length-1-n],o=n%4===3;if(r.kind==="digit"&&o)return!1;if(r.kind==="comma"){if(!o)return!1;t++}}return t>0},Y8=(e,t)=>{let n=(s,i,d)=>{if(!(i.length<=1))return{start:s,end:s+i.length-1,digits:i.flatMap(c=>c.kind==="digit"?[c.value]:[]),isNumericalReading:nk(i)?!1:d}};if(!nk(t)&&H8(t)){let s=n(e,t,!0);return s?[s]:[]}let r=[],o=e,a=[];for(let s of t.concat([{kind:"comma"}]))if(s.kind==="comma"){let i=n(o,a,void 0);i&&r.push(i),o+=a.length+1,a=[]}else a.push(s);return r},Q8=(e,t)=>{for(let n=0;n<t.digits.length;n++){let r=e[t.start+n];switch(t.digits[n]){case 0:sr(r,"\u30BC\u30ED",1);break;case 2:sr(r,"\u30CB\u30FC",1);break;case 5:sr(r,"\u30B4\u30FC",1);break}r.chainRule=null,n%2===0?(r.chainFlag=!1,n!==t.digits.length-1&&(r.accent=3)):r.chainFlag=!0}},X8=(e,t)=>{let n=0;for(let a=t.end;a>=t.start;a--)e[a].surface==="\uFF0C"&&(e.splice(a,1),n++);if(t.digits.length>om.length*4)return-n;let r=!1,o=0;for(let a=0;a<t.digits.length;a++){let s=t.digits[a],i=t.start+a+o,d=t.digits.length-a-1;s===0?bt(e[i]):r=!0,d%4===0?(r&&d>0&&(e.splice(i+1,0,lt(om[d/4])),o++),r=!1):s===1?e[i]=lt(rm[d%4]):s!==0&&(e.splice(i+1,0,lt(rm[d%4])),o++)}return o-n},rk=e=>{for(let r=0;r<e.length;r++){let o=e[r];if(!Bw(o)||!ot(o.pos))continue;let a=[],s=!0;for(let i of o.surface){let d=Hw.get(i);if(d===void 0){s=!1;break}a.push(lt(d))}s&&a.length>0&&(e.splice(r,1,...a),r+=a.length-1)}for(let r of e)if(r.surface!=="*"&&ot(r.pos)){let o=Yw.get(r.surface);o!==void 0&&(r.surface=o)}let t=V8(e),n=0;for(let r of t)r.start+=n,r.end+=n,r.isNumericalReading===!0?n+=X8(e,r):Q8(e,r);return e.filter(r=>r.moras.length>0)};var Z8=e=>e==="\uFF0E"||e==="\u30FB",J8=e=>e.pos[0]==="\u540D\u8A5E"&&e.pos[1]==="\u526F\u8A5E\u53EF\u80FD",eE=e=>e.pos[0]==="\u540D\u8A5E"&&e.pos[1]==="\u63A5\u5C3E"&&e.pos[2]==="\u52A9\u6570\u8A5E",ok=e=>J8(e)||eE(e),Ai=(e,t,n)=>{for(let{keys:r,table:o}of e)if(r.has(t))return o.get(n)},am=(e,t)=>sr(e,t.kana,t.accent),ak=(e,t)=>{let n=e.moras[0];if(n===void 0||n.spec.pseudo)return;let o=(t==="voiced"?Qw:Xw).get(n.spec.kana);if(o===void 0)return;let a=Fn(o);if(a.length!==1||a[0].moras.length!==1)throw new Error(`\u5185\u90E8\u30A8\u30E9\u30FC: \u6FC1\u97F3\u5316\u7D50\u679C ${o} \u304C1\u30E2\u30FC\u30E9\u3067\u306A\u3044`);e.moras[0]=wn(a[0].moras,n.voiced?[]:[0])[0]},tE="\uFF0E,\u540D\u8A5E,\u63A5\u5C3E,\u52A9\u6570\u8A5E,*,*,*,\uFF0E,\u30C6\u30F3,\u30C6\u30F3,0/2,*,-1",nE="\u4E00\u65E5,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u4E00\u65E5,\u30C4\u30A4\u30BF\u30C1,\u30C4\u30A4\u30BF\u30C1,4/4,*",rE="\u5341\u56DB\u65E5,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u5341\u56DB\u65E5,\u30B8\u30E5\u30A6\u30E8\u30C3\u30AB,\u30B8\u30E5\u30FC\u30E8\u30C3\u30AB,1/5,*",oE="\u5341\u56DB\u65E5\u9593,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u5341\u56DB\u65E5\u9593,\u30B8\u30E5\u30A6\u30E8\u30C3\u30AB\u30AB\u30F3,\u30B8\u30E5\u30FC\u30E8\u30C3\u30AB\u30AB\u30F3,5/7,*",sk="\u4E8C\u5341,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u4E8C\u5341,\u30CB\u30B8\u30E5\u30A6,\u30CB\u30B8\u30E5\u30FC,1/3,*",aE="\u56DB\u65E5,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u56DB\u65E5,\u30E8\u30C3\u30AB,\u30E8\u30C3\u30AB,0/3,*,0",sE="\u56DB\u65E5\u9593,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u56DB\u65E5\u9593,\u30E8\u30C3\u30AB\u30AB\u30F3,\u30E8\u30C3\u30AB\u30AB\u30F3,3/5,*,0",iE="\u4E8C\u5341\u65E5,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u4E8C\u5341\u65E5,\u30CF\u30C4\u30AB,\u30CF\u30C4\u30AB,0/3,*",dE="\u4E8C\u5341\u65E5\u9593,\u540D\u8A5E,\u526F\u8A5E\u53EF\u80FD,*,*,*,*,\u4E8C\u5341\u65E5\u9593,\u30CF\u30C4\u30AB\u30AB\u30F3,\u30CF\u30C4\u30AB\u30AB\u30F3,3/5,*",ik=e=>{{let t="disabled";for(let n=1;n+1<e.length;n++){let[r,o,a]=[e[n-1],e[n],e[n+1]];if(t==="ifMeishi"){t="skipping";continue}if(t==="skipping"){if(o.pos[0]==="\u540D\u8A5E")continue;t="disabled";continue}if(o.surface!==""&&r.surface!==""&&Z8(o.surface)&&ot(r.pos)&&ot(a.pos)){switch(e[n]=lt(tE),e[n].chainFlag=!0,r.surface){case"\u3007":case"\uFF10":sr(r,"\u30EC\u30FC",1);break;case"\u4E8C":sr(r,"\u30CB\u30FC",1);break;case"\u4E94":sr(r,"\u30B4\u30FC",1);break;case"\u516D":sr(r,"\u30ED\u30AF",1);break}t="ifMeishi"}}}for(let t=1;t<e.length;t++){let[n,r]=[e[t-1],e[t]];if(!ot(n.pos)||!ok(r))continue;let o=Ai(Ww,r.surface,n.surface);o!==void 0&&am(n,o);let a=Ai(Uw,r.surface,n.surface);a!==void 0&&ak(r,a),n.chainFlag=!1,r.chainFlag=!0}for(let t=1;t<e.length;t++){let[n,r]=[e[t-1],e[t]];if(!ot(n.pos))continue;ot(r.pos)&&r.surface!==""&&(tm.has(n.surface)&&nm.has(r.surface)?(n.chainFlag=!1,r.chainFlag=!0):nm.has(n.surface)&&tm.has(r.surface)&&(r.chainFlag=!1));let o=Ai(qw,r.surface,n.surface);o!==void 0&&am(n,o);let a=Ai(Kw,r.surface,n.surface);a!==void 0&&ak(r,a)}for(let t=0;t+1<e.length;t++){let n=t>0?e[t-1]:void 0,[r,o]=[e[t],e[t+1]];if(o.surface===""||!ot(r.pos)||n!==void 0&&!_i(n.pos)&&ot(n.pos)||!ok(o))continue;if(jw.find(i=>i.surface===o.surface&&i.prons.has(o.pronOrig))!==void 0){let i=zw.get(r.surface);i!==void 0&&am(r,i)}let s=Ai(Vw,o.surface,r.surface);s!==void 0&&(n!==void 0&&n.surface.includes("\u6708")&&r.surface==="\u4E00"&&o.surface==="\u65E5"?e[t]=lt(nE):e[t]=lt(s),bt(o))}if(e.length>2)for(let t=0;t+2<e.length;t++){let n=t>0?e[t-1]:void 0;if(n!==void 0&&ot(n.pos))continue;let[r,o,a]=[e[t],e[t+1],e[t+2]],s=e[t+3],i=[r.surface,o.surface,a.surface,s?.surface];i[0]==="\u5341"&&i[1]==="\u56DB"&&i[2]==="\u65E5"?(e[t]=lt(rE),bt(o),bt(a)):i[0]==="\u5341"&&i[1]==="\u56DB"&&i[2]==="\u65E5\u9593"?(e[t]=lt(oE),bt(o),bt(a)):i[0]==="\u4E8C"&&i[1]==="\u5341"&&i[2]==="\u56DB"&&i[3]==="\u65E5"?(e[t]=lt(sk),e[t+1]=lt(aE),bt(a),bt(s)):i[0]==="\u4E8C"&&i[1]==="\u5341"&&i[2]==="\u56DB"&&i[3]==="\u65E5\u9593"?(e[t]=lt(sk),e[t+1]=lt(sE),bt(a),bt(s)):i[0]==="\u4E8C"&&i[1]==="\u5341"&&i[2]==="\u65E5"?(e[t]=lt(iE),bt(o),bt(a)):i[0]==="\u4E8C"&&i[1]==="\u5341"&&i[2]==="\u65E5\u9593"&&(e[t]=lt(dE),bt(o),bt(a))}return e.filter(t=>t.moras.length>0)};var dk=e=>{for(let t=1;t<e.length;t++)e[t].chainFlag===void 0&&(e[t].chainFlag=cE(e[t-1],e[t]))},cE=(e,t)=>{let n=e.pos,r=t.pos;return Zf(r)?!0:kn(n)&&Mw(r)||Gw(n)&&kn(r)||Tw(r)||_i(n)||_i(r)||kn(n)&&ar(r)||kn(n)&&xi(r)||kn(n)&&Jf(r)?!1:ar(n)&&Iw(r)&&Al(n)||ar(n)&&_l(r)&&Al(n)||xi(n)&&_l(r)&&Al(n)||Nw(n)&&_l(r)&&(e.surface==="\u3066"||e.surface==="\u3067")?!0:Zf(n)&&kn(r)?!1:($n(n)||aa(n))&&($n(r)||aa(r))?!0:$n(n)||aa(n)?!1:$n(r)||aa(r)?!0:em(n)||em(r)||Yf(n)||Qf(n)||Xf(n)||Yf(r)||Qf(r)||Xf(r)||ar(n)&&(xi(r)||kn(r))||Jf(n)&&kn(r)||xi(n)&&kn(r)?!1:(kn(n)&&kn(r),!0)};var ck=e=>{if(e.length===0)return;let t=0,n=0;for(let r=0;r<e.length;r++){let o=e[r],a=r>0?e[r-1]:void 0,s=r+1<e.length?e[r+1]:void 0,i,d,c;r===0||o.chainFlag!==!0?(t=r,n=0,o.surface==="\u5341"&&s!==void 0&&ot(s.pos)&&(c=0)):a!==void 0&&(i=lE(o,a,e[t],n),ot(a.pos)&&ot(o.pos)&&(d=uE(a,o,s))),n+=nn(o),i!==void 0&&(e[t].accent=i),d!==void 0&&(e[r-1].accent=d),c!==void 0&&(o.accent=c)}},lE=(e,t,n,r)=>{let o=e.accent,a=n.accent,s=e.chainRule!==null?Ow(e.chainRule,t.pos):void 0;if(s===void 0)return a;let i=()=>Math.max(0,r+s.addType);switch(s.accentType){case"F1":return a;case"F2":return a===0?i():a;case"F3":return a!==0?i():a;case"F4":return i();case"F5":return 0;case"C1":return r+o;case"C2":return r+1;case"C3":return r;case"C4":return 0;case"C5":return a;case"P1":return a===0?0:r+o;case"P2":return a===0?0:r+o;case"P6":return 0;case"P14":return a!==0?r+o:a;default:return a}},uE=(e,t,n)=>{let r=e.surface,o=t.surface,a=n?.surface,s=["\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94","\u516D","\u4E03","\u516B","\u4E5D"];if(o==="\u5341")return["\u4E94","\u516D","\u516B"].includes(r)&&a!==void 0&&s.includes(a)?0:1;if(o==="\u767E")return r==="\u4E03"?2:["\u4E09","\u56DB","\u4E5D","\u4F55"].includes(r)?1:nn(e)+nn(t);if(o==="\u5343")return nn(e)+1;if(o==="\u4E07")return nn(e)+1;if(o==="\u5104")return["\u4E00","\u516D","\u4E03","\u516B","\u5E7E"].includes(r)?2:1;if(o==="\u5146")return["\u516D","\u4E03"].includes(r)?2:1};var lk=new Set(["k","ky","s","sh","t","ty","ch","ts","h","f","hy","p","py"]),pk=e=>{let t=[],n=0,r=0;e.forEach((o,a)=>{o.chainFlag!==!0&&(n=0,r=o.accent);for(let s of o.moras)t.push({mora:s,nodeIndex:a,pos:o.pos,flag:s.voiced?void 0:!1,midx:n,atype:r}),n++});for(let o=0;o<t.length;o++){let a=t[o],s=t[o+1],i=t[o+2];if(s!==void 0&&i!==void 0){let d=a.nodeIndex===s.nodeIndex&&s.nodeIndex!==i.nodeIndex,c=ar(s.pos)||$n(s.pos)||s.pos[0]==="\u611F\u52D5\u8A5E",l=(a.mora.spec.kana==="\u30DE"||a.mora.spec.kana==="\u30C7")&&s.mora.spec.kana==="\u30B9"&&!s.mora.spec.pseudo&&!a.mora.spec.pseudo;d&&c&&l&&(s.flag=i.mora.spec.pseudo==="question"||i.mora.spec.vowel==="long")}if(s!==void 0){let d=a.flag!==!1&&s.flag===void 0&&(i===void 0||i.flag!==!1),c=ar(s.pos)||$n(s.pos)||aa(s.pos),l=s.mora.spec.kana==="\u30B7"&&!s.mora.spec.pseudo&&a.nodeIndex!==s.nodeIndex&&(i===void 0||i.nodeIndex!==s.nodeIndex);d&&c&&l&&(s.atype===s.midx+1?s.flag=!0:s.flag=uk(s.mora,i?.mora),s.flag===!1&&(a.flag??=!0,i!==void 0&&(i.flag??=!0)))}a.flag===void 0&&(xl(a.pos)||s?.flag===!1||a.atype===a.midx+1?a.flag=!0:a.flag=uk(a.mora,s?.mora)),a.flag===!1&&s!==void 0&&(s.flag??=!0),a.mora.voiced=a.flag??!0}},uk=(e,t)=>{if(t===void 0)return!0;let n=e.spec.consonant,r=e.spec.vowel,o=t.spec.consonant;if(!(r!=="i"&&r!=="u"))return n==="s"&&(o==="s"||o==="sh")||(n==="f"||n==="h")&&(o==="f"||o==="h"||o==="hy")?!0:!(n!==null&&o!==null&&lk.has(n)&&lk.has(o))};var sm=(e,t,n)=>{let r=Pw(e,t,n),o=Fw(Cw(r));return o=rk(o),o=ik(o),dk(o),ck(o),pk(o),o};var im=e=>e.vowel==="cl"?["q"]:e.vowel==="N"?["N"]:e.consonant!==void 0?[e.consonant,e.vowel]:[e.vowel],fk=(e,t)=>{let n=[],r=t;for(let o of e.moras){if(o.spec.pseudo)continue;let a=o.spec.vowel==="long"?r??"o":o.spec.vowel,s=o.spec.consonant==="-"||o.spec.vowel==="N"||o.spec.vowel==="cl";n.push({kana:o.spec.kana,consonant:s?void 0:o.spec.consonant??void 0,vowel:a,devoiced:o.voiced?void 0:!0}),r=a}return n};var pE=new Map([["\u3001",","],["\uFF0C",","],["\u3002","."],["\uFF0E","."],["\uFF01","!"],["\uFF1F","?"],["\u2026","\u2026"],["\u2019","'"],["\u2212","-"],["\uFF0D","-"]]),Rl=e=>{let t=[];for(let n of e){let r=pE.get(n);r!==void 0&&t.push({surface:n,punct:r})}return t};var dm=e=>{let t=[];for(let n of e){if(nn(n)===0){if(t.length===0)continue;let a=t[t.length-1],s=fE(n);s!==void 0&&(a.pauseAfter=s),a.punctuations.push(...Rl(n.surface));continue}(n.chainFlag!==!0||t.length===0)&&t.push({words:[],accentNucleus:n.accent,pauseAfter:"none",punctuations:[]});let r=t[t.length-1],o=r.words.at(-1)?.moras.at(-1)?.vowel;r.words.push({node:n,moras:fk(n,o)})}return t.length>0&&(t[t.length-1].pauseAfter="long"),t},cm=e=>{let t=[];for(let n of e){if(nn(n)>0)break;t.push(...Rl(n.surface))}return t},mk=(e,t)=>{let n=dm(t).map(r=>({moras:r.words.flatMap(o=>o.moras),accentNucleus:r.accentNucleus,pauseAfter:r.pauseAfter,punctuations:r.punctuations.map(o=>o.punct)}));return{normalizedText:e,accentPhrases:n,leadingPunctuations:cm(t).map(r=>r.punct)}},fE=e=>{if(e.pos[0]==="\u8A18\u53F7"){if(e.pos[1]==="\u8AAD\u70B9")return"short";if(e.pos[1]==="\u53E5\u70B9")return"long"}};var lm=e=>{let t=[],n=r=>t.push({surface:r.surface,phones:[r.punct]});for(let r of cm(e))n(r);for(let r of dm(e)){for(let o of r.words)t.push({surface:o.node.surface,phones:o.moras.flatMap(im)});for(let o of r.punctuations)n(o)}return t};var gk=(e,t,n)=>{let r=sm(e,t,n);return{result:mk(Si(t),r),words:lm(r)}};var gE=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),hE=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),sa=64,ir=(e,t)=>e>>>t|e<<32-t,um=(e,t,n,r)=>{for(let p=0;p<16;p++){let f=r+p*4;t[p]=n[f]<<24|n[f+1]<<16|n[f+2]<<8|n[f+3]}for(let p=16;p<64;p++){let f=t[p-15],m=t[p-2],g=ir(f,7)^ir(f,18)^f>>>3,y=ir(m,17)^ir(m,19)^m>>>10;t[p]=t[p-16]+g+t[p-7]+y>>>0}let o=e[0],a=e[1],s=e[2],i=e[3],d=e[4],c=e[5],l=e[6],u=e[7];for(let p=0;p<64;p++){let f=ir(d,6)^ir(d,11)^ir(d,25),m=d&c^~d&l,g=u+f+m+gE[p]+t[p]>>>0,y=ir(o,2)^ir(o,13)^ir(o,22),h=o&a^o&s^a&s,b=y+h>>>0;u=l,l=c,c=d,d=i+g>>>0,i=s,s=a,a=o,o=g+b>>>0}e[0]=e[0]+o>>>0,e[1]=e[1]+a>>>0,e[2]=e[2]+s>>>0,e[3]=e[3]+i>>>0,e[4]=e[4]+d>>>0,e[5]=e[5]+c>>>0,e[6]=e[6]+l>>>0,e[7]=e[7]+u>>>0},hk=()=>{let e=hE.slice(),t=new Uint32Array(64),n=new Uint8Array(sa),r=0,o=0;return{update:i=>{o+=i.length;let d=0;if(r>0){let c=Math.min(sa-r,i.length);if(n.set(i.subarray(0,c),r),r+=c,d=c,r<sa)return;um(e,t,n,0),r=0}for(;d+sa<=i.length;)um(e,t,i,d),d+=sa;d<i.length&&(n.set(i.subarray(d),0),r=i.length-d)},hex:()=>{let i=new Uint8Array(r<sa-8?64:128);i.set(n.subarray(0,r)),i[r]=128;let d=new DataView(i.buffer);d.setUint32(i.length-8,Math.floor(o/536870912)),d.setUint32(i.length-4,o*8>>>0);let c=e.slice();for(let u=0;u<i.length;u+=sa)um(c,t,i,u);let l="";for(let u of c)l+=u.toString(16).padStart(8,"0");return l}}};var yE=[429,503],bE=5,wE=1e3,kE=2**31-1,$E=e=>e==="GET"||e==="HEAD",vE=e=>{if(e===void 0)return;let t=e.trim();if(/^\d+$/.test(t))return Number(t)*1e3;if(!/^[A-Za-z]/.test(t))return;let n=Date.parse(t);if(!Number.isNaN(n))return Math.max(0,n-Date.now())},SE=(e,t)=>{let{statuses:n,maxRetries:r,baseDelayMs:o,maxDelayMs:a}=e;if(r!==void 0&&(!Number.isSafeInteger(r)||r<0))throw new Error(`fetch-cache: retry.maxRetries \u306F 0 \u4EE5\u4E0A\u306E\u6574\u6570\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044: ${r} (${t})`);for(let[s,i]of[["baseDelayMs",o],["maxDelayMs",a]])if(i!==void 0&&!(Number.isFinite(i)&&i>=0))throw new Error(`fetch-cache: retry.${s} \u306F 0 \u4EE5\u4E0A\u306E\u6709\u9650\u6570\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044: ${i} (${t})`);for(let s of n??[])if(!Number.isSafeInteger(s)||s<400||s>599)throw new Error(`fetch-cache: retry.statuses \u306F 400\u301C599 \u306E\u6574\u6570\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044: ${s} (${t})`)},xE=(e,t)=>new Promise((n,r)=>{if(t===void 0){setTimeout(n,e);return}if(t.aborted){r(t.reason);return}let o,a=()=>{clearTimeout(o),r(t.reason)};o=setTimeout(()=>{t.removeEventListener("abort",a),n()},e),t.addEventListener("abort",a,{once:!0})}),_E=(e,t)=>{if(e!==void 0)try{e(t)}catch(n){console.warn(`fetch-cache: onRetry \u30EA\u30B9\u30CA\u30FC\u304C throw \u3057\u307E\u3057\u305F\uFF08\u901A\u77E5\u306E\u307F\u4E2D\u65AD\u30FB\u518D\u8A66\u884C\u306F\u7D9A\u884C\uFF09 (${t.url})`,n)}},Ri=e=>e===0?"":`\uFF08\u518D\u8A66\u884C ${e} \u56DE\u306E\u5F8C\uFF09`,Pi=async(e,t,n,r,o)=>{if(r!==void 0&&r!==!1&&SE(r,t),r===!1||!$E((n?.method??"GET").toUpperCase()))return{response:await e(t,n),retries:0};let a=r?.statuses??yE,s=r?.maxRetries??bE,i=r?.baseDelayMs??wE,d=r?.maxDelayMs,c=0;for(;;){let l=await e(t,n);if(!a.includes(l.status)||c>=s)return{response:l,retries:c};let u=l.headers.get("retry-after")??void 0,p=Math.min(vE(u)??i*2**c,d??1/0);if(p>kE)return{response:l,retries:c};c+=1,await l.body?.cancel().catch(()=>{}),_E(o,{url:t,status:l.status,attempt:c,delayMs:p,retryAfter:u}),await xE(p,n?.signal??void 0)}};var ia="fetch-cache",mm="https://fetch-cache.invalid",ts=`${mm}/v1/`,$k=(e,t)=>{let n=typeof e;if(n!=="string"&&n!=="number"&&n!=="boolean")throw new Error(`fetch-cache: key \u306E\u8981\u7D20\u306F string | number | boolean \u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\uFF08${n} \u306F\u4E0D\u53EF\uFF09: ${JSON.stringify(t)}`);if(n==="number"&&!Number.isFinite(e))throw new Error(`fetch-cache: key \u306E\u6570\u5024\u8981\u7D20\u306F\u6709\u9650\u5024\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\uFF08NaN / Infinity \u306F JSON \u76F4\u5217\u5316\u3067\u885D\u7A81\u3057\u307E\u3059\uFF09: ${JSON.stringify(t)}`)},Ei=e=>{if(e.length===0)throw new Error("fetch-cache: key \u306F 1 \u8981\u7D20\u4EE5\u4E0A\u306E\u914D\u5217\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044");for(let t of e)$k(t,e);return ts+e.map(t=>encodeURIComponent(JSON.stringify(t))).join("/")},AE=e=>{if(!e.startsWith(ts))return;let t=[];for(let n of e.slice(ts.length).split("/")){let r;try{r=JSON.parse(decodeURIComponent(n))}catch{return}if(typeof r=="string"||typeof r=="boolean")t.push(r);else if(typeof r=="number"&&Number.isFinite(r))t.push(r);else return}return Ei(t)===e?t:void 0},hm=e=>{let t;try{let n=globalThis.document?.baseURI??globalThis.location?.href;t=new URL(e,n)}catch(n){throw new Error(`fetch-cache: URL \u3092\u89E3\u91C8\u3067\u304D\u307E\u305B\u3093 (${e})`,{cause:n})}if(t.origin===mm)throw new Error(`fetch-cache: ${mm} \u306F\u30AD\u30FC\u76F4\u5217\u5316\u306E\u4E88\u7D04 origin \u3067\u3059\uFF08URL \u306B\u306F\u4F7F\u3048\u307E\u305B\u3093\uFF09 (${t.href})`);return t.hash="",t.href};var Oi=()=>typeof caches<"u"?caches:void 0,RE=e=>{console.warn(`fetch-cache: \u30AD\u30E3\u30C3\u30B7\u30E5 ${e.op} \u306B\u5931\u6557\u3057\u305F\u305F\u3081 network \u3078\u7E2E\u9000\u3057\u307E\u3059 (${e.url})`,e.error)},PE=e=>{console.warn(`fetch-cache: \u30AD\u30E3\u30C3\u30B7\u30E5 ${e.op} \u306B\u5931\u6557\u3057\u305F\u305F\u3081\u30A8\u30F3\u30C8\u30EA\u7121\u3057\u3068\u3057\u3066\u6271\u3044\u307E\u3059 (${e.url})`,e.error)},vk=e=>{let t=e.headers.get("content-length");if(t===null)return;let n=Number(t);return Number.isFinite(n)&&n>=0?n:void 0},EE=e=>{if(!(!Number.isSafeInteger(e)||e<=0))try{return new Uint8Array(e)}catch{return}},Rr=class extends Error{constructor(t,n,r){super(`fetch-cache: into \u306E\u5BB9\u91CF ${n} \u30D0\u30A4\u30C8\u306B\u53CE\u307E\u308A\u307E\u305B\u3093\uFF08${r}\uFF09 (${t})`),this.name="IntoCapacityError"}},Ol=(e,t,n,r)=>new Error(`fetch-cache: \u53D7\u4FE1\u304C\u7533\u544A ${t} \u30D0\u30A4\u30C8\u3092\u8D85\u3048\u305F\uFF08${n} \u30D0\u30A4\u30C8${r?"\u4EE5\u4E0A":""}\uFF09 (${e})`),yk=async(e,t,n,r,o,a="network",s)=>{let i=vk(e),d=(y,h)=>a==="cache"?`\u30AD\u30E3\u30C3\u30B7\u30E5\u30A8\u30F3\u30C8\u30EA ${y} \u30D0\u30A4\u30C8${h?"\u4EE5\u4E0A":""} \u2014 \u30A8\u30F3\u30C8\u30EA\u306F\u6B8B\u3063\u3066\u3044\u307E\u3059\uFF08evictUrl / evict \u3067\u6D88\u3059\u304B\u3001into \u7121\u3057\u3067\u8AAD\u307F\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\uFF09`:`\u53D7\u4FE1 ${y} \u30D0\u30A4\u30C8${h?"\u4EE5\u4E0A":""}`,c;if(o!==void 0)c=o;else if(r!==void 0){if(Number.isSafeInteger(r)&&r>0)try{c=new Uint8Array(r)}catch(y){throw await e.body?.cancel().catch(()=>{}),new Error(`fetch-cache: expectedBytes ${r} \u306E\u53D7\u4FE1\u30D0\u30C3\u30D5\u30A1\u3092\u78BA\u4FDD\u3067\u304D\u307E\u305B\u3093\uFF08\u5B9F\u884C\u74B0\u5883\u306E\u5358\u4E00 ArrayBuffer \u4E0A\u9650\u3092\u8D85\u3048\u3066\u3044\u308B\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\uFF09 (${t})`,{cause:y})}}else i!==void 0&&(c=EE(i));let l=e.body;if(l===null){let y=new Uint8Array(await e.arrayBuffer());if(s!==void 0&&y.length>s)throw Ol(t,s,y.length,!1);if(n?.({loaded:y.length,total:i}),o===void 0)return y;if(y.length>o.length)throw new Rr(t,o.length,d(y.length,!1));return o.set(y),o.subarray(0,y.length)}let u=[],p=0,f=l.getReader();for(;;){let{done:y,value:h}=await f.read();if(y)break;if(s!==void 0&&p+h.length>s)throw await f.cancel().catch(()=>{}),Ol(t,s,p+h.length,!0);if(c!==void 0)if(p+h.length>c.length){if(o!==void 0)throw await f.cancel().catch(()=>{}),new Rr(t,o.length,d(p+h.length,!0));u.push(c.subarray(0,p)),c=void 0}else c.set(h,p);c===void 0&&u.push(h),p+=h.length,n?.({loaded:p,total:i})}if(o!==void 0)return o.subarray(0,p);if(c!==void 0)return p===c.length?c:c.slice(0,p);let m=new Uint8Array(p),g=0;for(let y of u)m.set(y,g),g+=y.length;return m},ns="x-fetch-cache-sha256",bk=(e,t)=>{let n=new ReadableStream({start(r){r.enqueue(e),r.close()}});return t===void 0?new Response(n):new Response(n,{headers:{[ns]:t}})},OE=e=>e.buffer instanceof ArrayBuffer,BE=async e=>{let t=await crypto.subtle.digest("SHA-256",OE(e)?e:new Uint8Array(e));return Array.from(new Uint8Array(t),n=>n.toString(16).padStart(2,"0")).join("")},ym=/^[0-9a-f]{64}$/,gm=async(e,t,n=!1)=>{if(t.sha256!==void 0&&!n){let r=await BE(e);if(r!==t.sha256)throw new Error(`fetch-cache: SHA-256 \u4E0D\u4E00\u81F4: ${r} != ${t.sha256}`)}return await t.validate?.(e),t.decode===void 0?e:await t.decode(e)},pm=new Map,fm=new Set,Pl=(e,t)=>n=>{try{e(n)}catch(r){console.warn(`fetch-cache: onProgress \u30EA\u30B9\u30CA\u30FC\u304C throw \u3057\u307E\u3057\u305F\uFF08\u901A\u77E5\u306E\u307F\u4E2D\u65AD\u30FB\u53D6\u5F97\u306F\u7D9A\u884C\uFF09 (${t})`,r)}},wk=async(e,t,n,r)=>{let o=n.fetch??globalThis.fetch,a=n.onCacheError??RE,s=n.cache??!0?n.caches??Oi():void 0,i;if(s!==void 0)try{i=await s.open(ia)}catch(p){a({op:"open",url:e,error:p})}if(i!==void 0){let p,f=null,m=!1;try{let g=await i.match(t);g!==void 0&&(f=g.headers.get(ns),n.sha256!==void 0&&f!==null&&f!==n.sha256?(m=!0,await g.body?.cancel().catch(()=>{})):p=n.into===void 0?new Uint8Array(await g.arrayBuffer()):await yk(g,e,void 0,void 0,n.into,"cache"))}catch(g){if(g instanceof Rr)throw g;a({op:"match",url:e,error:g})}if(m)try{await i.delete(t)}catch(g){a({op:"delete",url:e,error:g})}else if(p!==void 0)try{let g=n.sha256!==void 0&&f===n.sha256&&n.recheck!==!0,y=await gm(p,n,g);if(n.sha256!==void 0&&f===null)try{await i.put(t,bk(p,n.sha256))}catch(h){a({op:"put",url:e,error:h})}return{raw:p,decoded:y}}catch{try{await i.delete(t)}catch(g){a({op:"delete",url:e,error:g})}}}let{response:d,retries:c}=await Pi(o,e,n.init,n.retry,n.onRetry);if(!d.ok)throw await d.body?.cancel().catch(()=>{}),new Error(`fetch-cache: HTTP ${d.status} ${d.statusText} (${e})${Ri(c)}`);let l=await yk(d,e,r,n.expectedBytes,n.into,"network",n.maxBytes),u=await gm(l,n);if(i!==void 0){let p=bk(l,n.sha256);try{await i.put(t,p)}catch(f){a({op:"put",url:e,error:f})}}return{raw:l,decoded:u}},bm=(e,t={})=>wm(e,void 0,t),kk=async(e,t,n)=>{if(n.cache===!1){let{decoded:c}=await wk(e,t,n,n.onProgress===void 0?void 0:Pl(n.onProgress,e));return c}let r=pm.get(t);if(r!==void 0){if(r.followers+=1,n.onProgress!==void 0){let l=Pl(n.onProgress,e);r.listeners.add(l),r.state.last!==void 0&&l(r.state.last)}let c=await r.promise;if(n.into!==void 0){if(c.length>n.into.length)throw new Rr(e,n.into.length,`\u4FDD\u5B58\u5F62 ${c.length} \u30D0\u30A4\u30C8`);n.into.set(c),c=n.into.subarray(0,c.length)}return await gm(c,n)}let o=new Set;n.onProgress!==void 0&&o.add(Pl(n.onProgress,e));let a={},s=c=>{a.last=c;for(let l of[...o])l(c)},i=Promise.withResolvers();i.promise.catch(()=>{});let d={promise:i.promise,listeners:o,state:a,followers:0};pm.set(t,d);try{let{raw:c,decoded:l}=await wk(e,t,n,s);return i.resolve(n.into!==void 0&&d.followers>0?c.slice():c),l}catch(c){throw i.reject(c),c}finally{pm.delete(t)}},wm=async(e,t,n={})=>{let r=hm(e),o=(n.init?.method??"GET").toUpperCase();if((n.cache??!0)&&o!=="GET")throw new Error(`fetch-cache: GET \u4EE5\u5916\uFF08${o}\uFF09\u306F\u30AD\u30E3\u30C3\u30B7\u30E5\u3067\u304D\u307E\u305B\u3093\uFF08Cache API \u306E\u5236\u7D04\uFF09\u3002cache: false \u3092\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044 (${r})`);let a=r;if(t!==void 0){if(n.cache===!1)throw new Error(`fetch-cache: cache: false \u3068 key \u306F\u4F75\u7528\u3067\u304D\u307E\u305B\u3093\uFF08\u30AD\u30E3\u30C3\u30B7\u30E5\u3092\u89E6\u3089\u306A\u3044\u547C\u3073\u51FA\u3057\u306B\u30AD\u30FC\u306F\u7121\u610F\u5473\u3067\u3059\uFF09 (${r})`);a=Ei(t)}if(n.sha256!==void 0){if(!ym.test(n.sha256))throw new Error(`fetch-cache: sha256 \u306F 64 \u6841\u306E\u5C0F\u6587\u5B57 hex \u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044: ${n.sha256} (${r})`);if(typeof crypto>"u"||crypto.subtle===void 0)throw new Error(`fetch-cache: crypto.subtle \u304C\u5229\u7528\u3067\u304D\u306A\u3044\u305F\u3081 sha256 \u691C\u8A3C\u304C\u3067\u304D\u307E\u305B\u3093 (${r})`)}else if(n.recheck!==void 0)throw new Error(`fetch-cache: recheck \u306F sha256 \u3068\u30BB\u30C3\u30C8\u3067\u306E\u307F\u6307\u5B9A\u3067\u304D\u307E\u3059 (${r})`);if(n.into!==void 0&&n.expectedBytes!==void 0&&n.expectedBytes>n.into.length)throw new Rr(r,n.into.length,`expectedBytes ${n.expectedBytes} \u30D0\u30A4\u30C8`);if(n.into===void 0)return await kk(r,a,n);let s=n.into.buffer;if(!(s instanceof ArrayBuffer))throw new Error(`fetch-cache: into \u306F ArrayBuffer \u80CC\u9762\u306E Uint8Array \u3092\u6E21\u3057\u3066\u304F\u3060\u3055\u3044\uFF08SharedArrayBuffer \u4E0D\u53EF\uFF09 (${r})`);if(fm.has(s))throw new Error(`fetch-cache: into \u306E\u30D0\u30C3\u30D5\u30A1\u306F\u5225\u306E\u53D6\u5F97\u3067\u4F7F\u7528\u4E2D\u3067\u3059\u3002\u540C\u3058\u30D0\u30C3\u30D5\u30A1\u306F\u9010\u6B21\u306B\u6E21\u3057\u56DE\u3057\u3066\u304F\u3060\u3055\u3044\uFF08\u4E26\u884C\u306B\u6E21\u3059\u3068\u53D7\u4FE1\u304C\u4EA4\u4E92\u306B\u66F8\u304B\u308C\u3001\u8A18\u9332\u30CF\u30C3\u30B7\u30E5\u4ED8\u304D\u306E\u4E0D\u6B63\u30A8\u30F3\u30C8\u30EA\u304C\u6B8B\u308A\u3048\u307E\u3059\uFF09 (${r})`);fm.add(s);try{return await kk(r,a,n)}finally{fm.delete(s)}};var Sk=async(e,t,n={})=>{let r=hm(e),o=(n.init?.method??"GET").toUpperCase();if(o!=="GET")throw new Error(`fetch-cache: prefetchUrl \u306F GET \u5C02\u7528\u3067\u3059\uFF08${o} \u306F Cache API \u306B\u683C\u7D0D\u3067\u304D\u307E\u305B\u3093\uFF09 (${r})`);let a=t===void 0?r:Ei(t),s=n.sha256;if(s!==void 0&&!ym.test(s))throw new Error(`fetch-cache: sha256 \u306F 64 \u6841\u306E\u5C0F\u6587\u5B57 hex \u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044: ${s} (${r})`);let i=n.caches??Oi();if(i===void 0)throw new Error(`fetch-cache: \u3053\u306E\u30E9\u30F3\u30BF\u30A4\u30E0\u306B\u306F caches \u304C\u7121\u3044\u305F\u3081 prefetch \u3067\u304D\u307E\u305B\u3093\uFF08fetchBytes \u3092\u4F7F\u3063\u3066\u304F\u3060\u3055\u3044\uFF09 (${r})`);let d=await i.open(ia),c=await d.match(a);if(c!==void 0&&(await c.body?.cancel().catch(()=>{}),s===void 0||c.headers.get(ns)===s))return!1;let l=n.fetch??globalThis.fetch,{response:u,retries:p}=await Pi(l,r,n.init,n.retry,n.onRetry);if(!u.ok)throw await u.body?.cancel().catch(()=>{}),new Error(`fetch-cache: HTTP ${u.status} ${u.statusText} (${r})${Ri(p)}`);let f=vk(u),m=n.onProgress===void 0?void 0:Pl(n.onProgress,r),g=n.maxBytes,y=s===void 0?void 0:hk(),h=S=>new Error(`fetch-cache: prefetch \u306E SHA-256 \u4E0D\u4E00\u81F4: ${S} != ${s} (${r})`),b,k=s===void 0?void 0:{headers:{[ns]:s}},x=u.body,v;if(x===null){let S=new Uint8Array(await u.arrayBuffer());if(g!==void 0&&S.length>g)throw Ol(r,g,S.length,!1);if(m?.({loaded:S.length,total:f}),y!==void 0){y.update(S);let _=y.hex();if(_!==s)throw h(_)}v=new Response(S,k)}else{let S=0,_=x.pipeThrough(new TransformStream({transform(A,P){if(S+=A.byteLength,g!==void 0&&S>g){b={error:Ol(r,g,S,!0),label:"\u53D7\u4FE1\u30D0\u30A4\u30C8\u4E0A\u9650\u306E\u8D85\u904E"},P.error(b.error);return}let C=y===void 0?A:A.slice();y?.update(C),m?.({loaded:S,total:f}),P.enqueue(C)},flush(A){if(y===void 0)return;let P=y.hex();P!==s&&(b={error:h(P),label:" SHA-256 \u4E0D\u4E00\u81F4"},A.error(b.error))}}));v=new Response(_,k)}try{await d.put(a,v)}catch(S){throw b!==void 0?b.error:new Error(`fetch-cache: prefetch \u306E\u30AD\u30E3\u30C3\u30B7\u30E5\u66F8\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\uFF08\u30D0\u30A4\u30C8\u5217\u306F\u624B\u5143\u306B\u6B8B\u3089\u306A\u3044\u305F\u3081 fetchBytes \u3078\u30D5\u30A9\u30FC\u30EB\u30D0\u30C3\u30AF\u3057\u3066\u304F\u3060\u3055\u3044\uFF09 (${r})`,{cause:S})}if(b!==void 0){try{await d.delete(a)}catch(S){throw new AggregateError([b.error,S],`fetch-cache: prefetch \u306E${b.label}\u306B\u52A0\u3048\u3001\u4E0D\u6B63\u30A8\u30F3\u30C8\u30EA\u306E\u524A\u9664\u306B\u3082\u5931\u6557\u3057\u307E\u3057\u305F\uFF08\u30A8\u30F3\u30C8\u30EA\u304C\u6B8B\u3063\u3066\u3044\u308C\u3070\u8A18\u9332\u304C\u4FE1\u983C\u3055\u308C\u7D9A\u3051\u307E\u3059 \u2014 evict \u3057\u3066\u304F\u3060\u3055\u3044\uFF09 (${r})`)}throw b.error}return!0},CE=()=>globalThis.Deno===void 0?"blob":"stream",xk=(e,t,n)=>{if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(t)||t<0)throw new Error(`fetch-cache: \u533A\u9593\u306F 0 \u4EE5\u4E0A\u306E\u6574\u6570\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044: offset ${e} / length ${t} (${n})`)},El=(e,t,n,r,o)=>new Error(`fetch-cache: \u533A\u9593 [${e}, ${e+t}) \u306F\u30A8\u30F3\u30C8\u30EA\u306E\u7BC4\u56F2\u5916\u3067\u3059\uFF08${n===void 0?`${t} \u30D0\u30A4\u30C8\u306E\u30D0\u30C3\u30D5\u30A1\u3092\u78BA\u4FDD\u3067\u304D\u307E\u305B\u3093`:`\u672C\u6587 ${n} \u30D0\u30A4\u30C8`}\uFF09 (${r})`,o===void 0?void 0:{cause:o}),TE=async(e,t,n,r,o)=>{if(xk(t,n,o),r?.throwIfAborted(),t+n>e.size)throw El(t,n,e.size,o);let a=new Uint8Array(await e.slice(t,t+n).arrayBuffer());if(a.length!==n)throw new Error(`fetch-cache: \u533A\u9593\u8AAD\u307F\u304C ${a.length} \u30D0\u30A4\u30C8\u3057\u304B\u8FD4\u3057\u307E\u305B\u3093\u3067\u3057\u305F\uFF08\u8981\u6C42 ${n} \u30D0\u30A4\u30C8\uFF09 (${o})`);return a},IE=async(e,t,n,r,o,a,s)=>{xk(r,o,s),a?.throwIfAborted();let i;try{i=new Uint8Array(o)}catch(f){throw El(r,o,void 0,s,f)}let d=await e.match(t);if(d===void 0)throw new Error(`fetch-cache: \u958B\u3044\u305F\u5F8C\u306B\u30A8\u30F3\u30C8\u30EA\u304C\u6D88\u3048\u307E\u3057\u305F\uFF08evict / clearCache / self-heal \u3068\u7AF6\u5408\u3057\u305F\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\uFF09 (${s})`);if(n!==void 0&&d.headers.get(ns)!==n)throw await d.body?.cancel().catch(()=>{}),new Error(`fetch-cache: \u958B\u3044\u305F\u5F8C\u306B\u30A8\u30F3\u30C8\u30EA\u304C\u5DEE\u3057\u66FF\u308F\u308A\u307E\u3057\u305F\uFF08\u8A18\u9332\u30CF\u30C3\u30B7\u30E5\u304C\u958B\u3044\u305F\u6642\u70B9\u3068\u4E00\u81F4\u3057\u307E\u305B\u3093 \u2014 \u4E26\u884C\u3059\u308B fetchBytes / prefetchUrl \u3068\u7AF6\u5408\u3057\u305F\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\uFF09 (${s})`);let c=d.body;if(c===null){if(r+o>0)throw El(r,o,0,s);return new Uint8Array(0)}let l=c.getReader(),u=0,p=0;try{for(;u<r||p<o;){a?.throwIfAborted();let{done:f,value:m}=await l.read();if(f)throw El(r,o,u+p,s);let g=m;if(u<r){let h=Math.min(r-u,g.length);u+=h,g=g.subarray(h)}let y=Math.min(o-p,g.length);i.set(g.subarray(0,y),p),p+=y}}finally{await l.cancel().catch(()=>{})}return i};var _k=async(e,t,n={})=>{let r=hm(e),o=t===void 0?r:Ei(t),a=n.onCacheError??PE;if(n.sha256!==void 0&&!ym.test(n.sha256))throw new Error(`fetch-cache: sha256 \u306F 64 \u6841\u306E\u5C0F\u6587\u5B57 hex \u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044: ${n.sha256} (${r})`);if(n.strategy!==void 0&&n.strategy!=="blob"&&n.strategy!=="stream")throw new Error(`fetch-cache: strategy \u306F "blob" / "stream" \u306E\u3069\u3061\u3089\u304B\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044: ${String(n.strategy)} (${r})`);let s=n.caches??Oi();if(s===void 0)return;let i;try{i=await s.open(ia)}catch(u){a({op:"open",url:r,error:u});return}let d;try{d=await i.match(o)}catch(u){a({op:"match",url:r,error:u});return}if(d===void 0)return;let c=d.headers.get(ns);if(n.sha256!==void 0&&c!==n.sha256){if(await d.body?.cancel().catch(()=>{}),c!==null)try{await i.delete(o)}catch(u){a({op:"delete",url:r,error:u})}return}let l=n.strategy??CE();if(l==="blob"){let u;try{u=await d.blob()}catch(p){a({op:"match",url:r,error:p});return}return{strategy:l,read:(p,f,m)=>TE(u,p,f,m?.signal,r)}}return await d.body?.cancel().catch(()=>{}),{strategy:l,read:(u,p,f)=>IE(i,o,n.sha256,u,p,f?.signal,r)}};var NE=e=>typeof e.keys=="function",Ak=e=>{if(!NE(e))throw new Error("fetch-cache: \u3053\u306E\u30E9\u30F3\u30BF\u30A4\u30E0\u306E Cache API \u306F keys() \u3092\u5B9F\u88C5\u3057\u3066\u3044\u306A\u3044\u305F\u3081\u5217\u6319\u3067\u304D\u307E\u305B\u3093\uFF08Deno 2.8 \u4EE5\u524D\u306A\u3069\uFF09");return e},Rk=e=>{for(let t of e)$k(t,e);return e.length===0?ts:Ei(e)},Pk=(e,t)=>t===ts?e.startsWith(ts):e===t||e.startsWith(`${t}/`),km=async(e,t={})=>{let n=Rk(e),r=t.caches??Oi();if(r===void 0||!await r.has(ia))return 0;let o=Ak(await r.open(ia)),a=0;for(let s of await o.keys())Pk(s.url,n)&&await o.delete(s)&&a++;return a},$m=async(e=[],t={})=>{let n=Rk(e),r=t.caches??Oi();if(r===void 0)return[];if(!await r.has(ia))return[];let o=Ak(await r.open(ia)),a=[];for(let s of await o.keys()){if(!Pk(s.url,n))continue;let i=AE(s.url);if(i===void 0)throw new Error(`fetch-cache: \u4E88\u7D04 origin \u914D\u4E0B\u306B\u5FA9\u5143\u3067\u304D\u306A\u3044\u30A8\u30F3\u30C8\u30EA\u304C\u3042\u308A\u307E\u3059: ${s.url}`);a.push(i)}return a};var ME="https://huggingface.co",Ek=e=>(e??ME).replace(/\/+$/,""),LE={model:"",dataset:"datasets/",space:"spaces/"},DE={model:"models",dataset:"datasets",space:"spaces"},rs=e=>/^[0-9a-f]{40}$/.test(e),FE=e=>e.split("/").map(encodeURIComponent).join("/"),vm=e=>{let t=Ek(e.hubUrl),n=e.kind??"model",r=e.revision??"main";return`${t}/${LE[n]}${e.repo}/resolve/${encodeURIComponent(r)}/${FE(e.path)}`},os=async(e,t={})=>{let n=e.revision??"main";if(rs(n))return n;let r=Ek(e.hubUrl),o=e.kind??"model",a=`${r}/api/${DE[o]}/${e.repo}/revision/${encodeURIComponent(n)}`,s=t.fetch??globalThis.fetch,{response:i,retries:d}=await Pi(s,a,t.init,t.retry,t.onRetry);if(!i.ok)throw await i.body?.cancel().catch(()=>{}),new Error(`fetch-cache: HTTP ${i.status} ${i.statusText} (${a})${Ri(d)}`);let c=await i.json();if(typeof c.sha!="string"||c.sha==="")throw new Error(`fetch-cache: revision \u89E3\u6C7A\u5FDC\u7B54\u306B sha \u304C\u7121\u3044 (${a})`);return c.sha},WE=e=>{if(!(e.expectedBytes===void 0&&e.validate===void 0))return async t=>{if(e.expectedBytes!==void 0&&t.length!==e.expectedBytes)throw new Error(`fetch-cache: ${e.path} \u306E\u30D0\u30A4\u30C8\u6570\u4E0D\u4E00\u81F4: ${t.length} != ${e.expectedBytes}`);await e.validate?.(t)}},Sm=(e,t)=>{if(t.sha256!==void 0)return["hf",e.kind??"model",e.repo,t.path,t.sha256]},UE=(e,t,n,r)=>{let o=vm({...e,revision:t,path:n.path}),a=r.onProgress;return wm(o,Sm(e,n),{cache:!0,sha256:n.sha256,recheck:n.sha256===void 0?void 0:r.recheck,validate:WE(n),decode:n.decode,expectedBytes:n.expectedBytes,maxBytes:n.expectedBytes,into:n.into,onProgress:a===void 0?void 0:s=>a({...s,path:n.path}),onCacheError:r.onCacheError,init:r.init,retry:r.retry,onRetry:r.onRetry,fetch:r.fetch,caches:r.caches})},xm=e=>{let t=typeof e=="string"?{path:e}:e;if(t.sha256!==void 0&&!/^[0-9a-f]{64}$/.test(t.sha256))throw new Error(`fetch-cache: sha256 \u306F 64 \u6841\u306E\u5C0F\u6587\u5B57 hex \u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044: ${t.sha256} (${t.path})`);if(t.expectedBytes!==void 0&&(!Number.isSafeInteger(t.expectedBytes)||t.expectedBytes<0))throw new Error(`fetch-cache: expectedBytes \u306F 0 \u4EE5\u4E0A\u306E\u6574\u6570\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044: ${t.expectedBytes} (${t.path})`);if(t.into!==void 0&&t.expectedBytes!==void 0&&t.expectedBytes>t.into.length)throw new Rr(t.path,t.into.length,`expectedBytes ${t.expectedBytes} \u30D0\u30A4\u30C8`);return t},_m=async(e,t,n={})=>{let r=xm(t),o=await os(e,{fetch:n.fetch,init:n.init,retry:n.retry,onRetry:n.onRetry});return await UE(e,o,r,n)},Ok=async(e,t,n={})=>{let r=xm(t),o=await os(e,{fetch:n.fetch,init:n.init,retry:n.retry,onRetry:n.onRetry}),a=vm({...e,revision:o,path:r.path}),s=n.onProgress;return{fetched:await Sk(a,Sm(e,r),{sha256:r.sha256,maxBytes:r.expectedBytes,onProgress:s===void 0?void 0:d=>s({...d,path:r.path}),init:n.init,retry:n.retry,onRetry:n.onRetry,fetch:n.fetch,caches:n.caches}),revision:o,url:a}};var Am=async(e,t,n={})=>{let r=xm(t);if(r.sha256===void 0)throw new Error(`fetch-cache: openHfFile \u306B\u306F sha256 \u306E\u5BA3\u8A00\u304C\u5FC5\u8981\u3067\u3059\uFF08\u7121\u5BA3\u8A00\u30D5\u30A1\u30A4\u30EB\u306E\u30AD\u30FC\u306F revision \u5165\u308A\u306E resolve URL \u3067\u3001\u89E3\u6C7A\u306B network \u304C\u8981\u308A\u307E\u3059 \u2014 \u3053\u306E API \u306F network \u306B\u51FA\u307E\u305B\u3093\uFF09 (${r.path})`);let o=vm({...e,path:r.path});return await _k(o,Sm(e,r),{sha256:r.sha256,strategy:n.strategy,onCacheError:n.onCacheError,caches:n.caches})};var jE="yomi-dict",zE=e=>{let n=new Uint8Array(e).buffer,r=new es(n),o=r.section("META"),a=JSON.parse(new TextDecoder().decode(new Uint8Array(n,o.offset,o.length)));if(a.checksums===void 0)throw new Error("JTD1: META \u306B checksums \u304C\u7121\u3044\uFF08\u7834\u640D\u306E\u53EF\u80FD\u6027\uFF09");for(let[s,i]of Object.entries(a.checksums)){let d=r.section(s),c=vl(new Uint8Array(n,d.offset,d.length));if(c!==i)throw new Error(`JTD1: \u30BB\u30AF\u30B7\u30E7\u30F3 ${s} \u306ECRC\u4E0D\u4E00\u81F4: ${c} != ${i}\uFF08\u7834\u640D\uFF09`)}},qE=e=>e.length>=2&&e[0]===31&&e[1]===139,KE=async e=>{let t=new Response(new Uint8Array(e)).body;if(t===null)throw new Error("\u8F9E\u66F8\u89E3\u51CD\u5931\u6557: gzip \u30B9\u30C8\u30EA\u30FC\u30E0\u304C\u7A7A");let n=t.pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(n).arrayBuffer())},VE=async e=>{let t=qE(e)?await KE(e):new Uint8Array(e);return zE(t),t},HE=async e=>{let t=e.revision??ow,n=e.url===void 0?await os({repo:sw,kind:"dataset",revision:t}):t,r=(e.url??aw).replace(/\{revision\}/g,n),o=await bm(r,{cacheName:e.cacheName??jE,cache:rs(n),decode:VE,onProgress:e.onProgress});return o.buffer instanceof ArrayBuffer?o.buffer:new Uint8Array(o).buffer},YE=async(e={})=>{let t=await HE(e);return vi.load(t,{verifyChecksums:!1})};var Bl="KRMC",Cl="KRGC";var QE=[268435456,536870912,805306368,1073741824],XE=QE[0],Bi=1024*1048576,Rm=1024,da=65536,Pm=64,lo=32*1048576,Em=64,Om=2145386496,Bm=/^[A-Za-z0-9._-]{1,64}$/,Cm=/^[A-Za-z0-9._:-]{1,64}$/,Bk=/^[0-9a-f]{64}$/;var K=class extends Error{constructor(t){super(t),this.name="ContainerFormatError"}},Im=(e,t)=>{if(!Number.isSafeInteger(e)||e<0)throw new K(`Value to align is not a non-negative safe integer: ${e}`);return Math.ceil(e/t)*t},Ik=e=>new TextEncoder().encode(e),Ck=(e,t)=>Ik(t).every((n,r)=>e[r]===n),Tk=(e,t,n)=>{let r=e.getBigUint64(t,!0);if(r>BigInt(Number.MAX_SAFE_INTEGER))throw new K(`${n} exceeds the safe integer range: ${r}`);return Number(r)},JE=e=>{if(e.kind==="graph"&&e.modelDescriptorLength!==0)throw new K("krg cannot have a model descriptor (length 0 MUST)");if(e.kind==="model"&&e.modelDescriptorLength===0)throw new K("krm always has a model descriptor (length 0 is the krg form)");if(e.graphDescriptorLength===0)throw new K("Graph descriptor length is 0");let t=new Uint8Array(new ArrayBuffer(24));t.set(Ik(e.kind==="model"?Bl:Cl),0);let n=new DataView(t.buffer);return n.setUint32(4,e.version,!0),n.setBigUint64(8,BigInt(e.graphDescriptorLength),!0),n.setBigUint64(16,BigInt(e.modelDescriptorLength),!0),t},Nk=e=>{if(e.byteLength<24)throw new K(`Header needs ${24} bytes but only ${e.byteLength} bytes are present`);let t=Ck(e,Bl)?"model":Ck(e,Cl)?"graph":void 0;if(t===void 0){let s=Array.from(e.subarray(0,4),i=>i.toString(16).padStart(2,"0")).join(" ");throw new K(`Unknown magic: ${s} (Karume containers are '${Bl}' / '${Cl}')`)}let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=n.getUint32(4,!0);if(r!==1)throw new K(`Unsupported container version ${r} (supported: ${1})`);let o=Tk(n,8,"graph descriptor length"),a=Tk(n,16,"model descriptor length");if(o===0)throw new K("Graph descriptor length is 0");for(let[s,i]of[["graph descriptor",o],["model descriptor",a]])if(i>lo)throw new K(`${s} length ${i} exceeds the limit ${lo}`);if(t==="graph"&&a!==0)throw new K(`krg but the model descriptor length is ${a}`);if(t==="model"&&a===0)throw new K("krm but the model descriptor length is 0");return{kind:t,version:r,graphDescriptorLength:o,modelDescriptorLength:a}},Gk=e=>24+e.graphDescriptorLength+e.modelDescriptorLength,Nm=(e,t)=>{let n=[0],r=e;for(let o of t){let a=o===0?r:Im(r,64);n.push(a),r=a+o}return{offsets:n,totalLength:r}},Mk=(e,t)=>{let n=JE({kind:"graph",version:1,graphDescriptorLength:e.byteLength,modelDescriptorLength:0}),r=Nm(24+e.byteLength,[t.byteLength]),o=new Uint8Array(new ArrayBuffer(r.totalLength));return o.fill(0),o.set(n,0),o.set(e,24),o.set(t,r.offsets[1]),o};var Nl=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),Gm=(e,t,n,r)=>{if(n>Em&&r(`${t}: nesting exceeded the depth limit ${Em}`),typeof e=="number"){Number.isFinite(e)||r(`${t}: non-finite number (including overflows such as 1e999)`);return}if(!(e===null||typeof e=="string"||typeof e=="boolean")){if(Array.isArray(e)){e.forEach((o,a)=>Gm(o,`${t}[${a}]`,n+1,r));return}if(Nl(e)){for(let o of Object.keys(e))o==="__proto__"&&r(`${t}: key '__proto__' is not accepted`),Gm(e[o],`${t}.${o}`,n+1,r);return}r(`${t}: value not representable as JSON`)}},Mm=(e,t,n,r)=>{e.byteLength>n&&r(`${t} exceeds the limit of ${n} bytes: ${e.byteLength}`);let o;try{o=new TextDecoder("utf-8",{fatal:!0}).decode(e)}catch(s){r(`${t} is invalid UTF-8: ${String(s)}`)}let a;try{a=JSON.parse(o)}catch(s){r(`${t} is invalid JSON: ${String(s)}`)}return Gm(a,t,0,r),a},Gl=(e,t)=>{let n=e[Symbol.iterator](),r=t[Symbol.iterator]();for(;;){let o=n.next(),a=r.next();if(o.done&&a.done)return 0;if(o.done)return-1;if(a.done)return 1;let s=o.value.codePointAt(0),i=a.value.codePointAt(0);if(s!==i)return s<i?-1:1}},dr=e=>[...e].sort(Gl),Il=class{entries;constructor(t){this.entries=t}toJSON(){throw new K("SortedEntries cannot be serialized with JSON.stringify (use canonicalJsonText)")}},Ci=(e,t=n=>n)=>new Il(dr(Object.keys(e)).map(n=>{if(n==="__proto__")throw new K("Key '__proto__' cannot be written");return[n,t(e[n],n)]}));var Lk=([e,t])=>`${JSON.stringify(e)}:${Ml(t)}`,Ml=e=>{if(e instanceof Il)return`{${e.entries.map(Lk).join(",")}}`;if(Array.isArray(e))return`[${Array.from(e,Ml).join(",")}]`;if(Nl(e))return`{${Object.entries(e).filter(([,n])=>n!==void 0).map(Lk).join(",")}}`;if(typeof e=="number"){if(!Number.isFinite(e))throw new K(`Non-finite number ${e} cannot be written`);return JSON.stringify(e)}if(e===null||typeof e=="string"||typeof e=="boolean")return JSON.stringify(e);throw new K(`Value not representable as JSON: ${typeof e}`)},Dk=e=>new TextEncoder().encode(Ml(e));var Lm=["f32","f16"],Dm=16,Ll=(e,t)=>({layout:e,packing:{blockElements:1,blockBytes:t,alignBytes:4},scale:"forbidden",grouping:void 0,zeroPoint:"forbidden",rowAxes:[],scaleDtype:void 0}),Fm=new Map([["f32",Ll("f32",4)],["f16",Ll("f16",2)],["bf16",Ll("bf16",2)],["i32",Ll("i32",4)],["int8-sym",{layout:"i8",packing:{blockElements:1,blockBytes:1,alignBytes:4},scale:"required",grouping:"channel",zeroPoint:"forbidden",rowAxes:[0,1],scaleDtype:"f32"}],["int4-sym-g",{layout:"i4",packing:{blockElements:8,blockBytes:4,alignBytes:4},scale:"required",grouping:"group",zeroPoint:"forbidden",rowAxes:[0],scaleDtype:"f32"}],["int4-sym-g-f16",{layout:"i4f16",packing:{blockElements:8,blockBytes:4,alignBytes:4},scale:"required",grouping:"group",zeroPoint:"forbidden",rowAxes:[0],scaleDtype:"f16"}],["int2-off",{layout:"i2",packing:{blockElements:16,blockBytes:4,alignBytes:4},scale:"required",grouping:"channel",zeroPoint:"forbidden",rowAxes:[0],scaleDtype:"f32"}],["ternary",{layout:"i2",packing:{blockElements:16,blockBytes:4,alignBytes:4},scale:"required",grouping:"channel",zeroPoint:"forbidden",rowAxes:[0],scaleDtype:"f32"}]]),Wm=e=>typeof e=="string"&&Fm.has(e),Wn=e=>uo(e).layout,uo=e=>{let t=Fm.get(e);if(t===void 0)throw new Error(`codec '${e}' is not in the codec ledger`);return t},Um=[...Fm.keys()].sort(Gl),jm=e=>Math.max(e,1),eO=(e,t)=>e===0?1:e/t,zm=(e,t)=>{let n=e[t];return n===0?0:e.reduce((r,o)=>r*o,1)/n},po=(e,t,n)=>[e[t],eO(zm(e,t),n)],Dl=(e,t,n)=>{let{blockElements:r,blockBytes:o}=uo(e).packing;if(t%r!==0)throw new Error(`${n}: element count ${t} is not divisible by the packing of codec '${e}' (${r} elements / block)`);return t/r*o},Ti=e=>{let t=uo(e).scaleDtype;if(t===void 0)throw new Error(`codec '${e}' is not quantized, so it has no scale`);return t==="f16"?2:4},Ii=(e,t,n)=>{if(!Number.isSafeInteger(t)||t<0)throw new Error(`${n}: scale element count ${t} is not a non-negative safe integer`);let r=Math.ceil(t*Ti(e)/4)*4;if(!Number.isSafeInteger(r))throw new Error(`${n}: scale byte count ${r} is outside the safe integer range`);return r};var Ni=class extends Error{name="I2Error"},qm=e=>e.length===2&&e.every(t=>typeof t=="number"&&Number.isSafeInteger(t)&&t>0)&&Number(e[1])%16===0,Fk=(e,t,n,r)=>{if(!qm(t))throw new Ni(`i2 shape [${t.join(",")}] must be positive rank 2 with a row length that is a multiple of 16`);let[o,a]=t,s=o*a;if(e.byteLength!==s/4)throw new Ni(`i2 payload of ${e.byteLength} bytes does not match shape [${t.join(",")}]`);if(r.length!==2||r[0]!==o||r[1]!==1||n.length!==o)throw new Ni(`i2 scale [${r.join(",")}] must be [${o},1]`);let i=new Float32Array(s);for(let d=0;d<o;d++){let c=n[d];for(let l=0;l<a;l++){let u=d*a+l,p=(e[u>>2]>>(u&3)*2&3)-2;i[u]=Math.fround(p*c)}}return i};var tO=e=>e.join("+"),Km=(e,t,n,r)=>{(!Number.isSafeInteger(n)||!Number.isSafeInteger(r)||n<0||r<0||n+r>t)&&ke(`block '${e}': range (offset ${n}, length ${r}) is not inside its ${t} bytes`)};function ke(e){throw new K(e)}var nO=e=>e==="f32"?["f32","f16","bf16","i8","i4","i4f16","i2"]:e==="i32"?["i32"]:[],rO=e=>2**Math.round(Math.log2(e))===e,Wk=e=>e.reduce((t,n)=>t*n,1),Fl=(e,t,n)=>{(e.length<t||e.length-t>=4)&&ke(`${n}: block '${e.id}' length ${e.length} is not payload ${t} bytes + padding (less than ${4})`)},oO=(e,t,n)=>{try{return Dl(e,t,n)}catch(r){return ke(r instanceof Error?r.message:String(r))}},aO=(e,t,n)=>{try{return Ii(e,t,n)}catch(r){return ke(r instanceof Error?r.message:String(r))}};var sO=(e,t,n)=>{let r=t.length===0?1:t[0];return(t.length===0||e%r!==0)&&ke(`${n}: payload ${e} bytes is not divisible by the leading dimension of ${r} rows, so it cannot be split into pieces`),e/r},iO=(e,t,n,r,o)=>{let a=`${e} scale`;t||ke(`${a}: a split scale needs a piece list (the scale is split on the data's pieces)`),r.length!==n.length&&ke(`${a}: ${r.length} scale pieces for ${n.length} data pieces (one scale piece per data piece \u2014 rule \u2462)`);let s=o.rowBytes,i=r.map((d,c)=>{let l=`${a} piece[${c}]`,u=n[c].rows;(d.rows[0]!==u[0]||d.rows[1]!==u[1])&&ke(`${l}: rows [${d.rows[0]}, ${d.rows[1]}) differ from the rows [${u[0]}, ${u[1]}) of data piece ${c} (rule \u2462)`);let p=o.locate(d.block,l),f=(u[1]-u[0])*s;return c<r.length-1?p.record.length!==f&&ke(`${l}: block '${p.record.id}' length ${p.record.length} differs from the ${f} bytes of its rows (a middle piece has no padding)`):Fl(p.record,f,l),{id:p.record.id,part:p.part,offset:p.record.offset,length:p.record.length,rows:[u[0],u[1]],payloadBytes:f}});return{id:tO(i.map(d=>d.id)),part:i[0].part,offset:i[0].offset,length:i.reduce((d,c)=>d+c.length,0),rows:[0,o.rowCount],payloadBytes:o.payload,pieces:i}},Uk=(e,t,n,r,o,a)=>{let{encoding:s}=r,i=uo(s.codec);nO(t).includes(i.layout)||ke(`${e}: semantic dtype '${t}' cannot be paired with codec '${s.codec}'`);let d=Wk(n);i.layout==="i2"&&!qm(n)&&ke(`${e}: codec '${s.codec}' needs a positive rank-2 declared shape with a row length that is a multiple of 16 ([${n.join(",")}])`);let c=oO(s.codec,d,e),l=n.length===0?1:n[0],u=[];if(r.pieces===void 0){let S=o(r.block,e);Fl(S.record,c,e),u.push({id:S.record.id,part:S.part,offset:S.record.offset,length:S.record.length,rows:[0,l],payloadBytes:c})}else{s.rowAxis!==void 0&&s.rowAxis!==0&&ke(`${e}: an initializer with rowAxis ${s.rowAxis} cannot be split into pieces (rule \u2463)`);let S=sO(c,n,e),_=r.pieces[r.pieces.length-1];_.rows[1]!==l&&ke(`${e}: the piece list ends at row ${_.rows[1]}, which falls short of / exceeds the leading dimension of the declared shape, ${l} rows (rule \u2463)`);let A=0;for(let[P,C]of r.pieces.entries()){let G=`${e} piece[${P}]`;for(let[U,ee]of C.rows.entries())(!Number.isSafeInteger(ee)||ee<0)&&ke(`${G}: row range ${U===0?"start":"end"} ${ee} is not a non-negative safe integer (rule \u2463)`);C.rows[1]<=C.rows[0]&&ke(`${G}: row range [${C.rows[0]}, ${C.rows[1]}) is an empty range (rule \u2463)`),C.rows[0]!==A&&ke(`${G}: row range [${C.rows[0]}, ${C.rows[1]}) does not continue from row ${A} (rule \u2463)`),A=C.rows[1];let M=o(C.block,G),O=u.at(-1);O!==void 0&&M.part<O.part&&ke(`${G}: part ${M.part} comes before part ${O.part} of the previous piece (the parts of pieces are non-decreasing in index order MUST \u2014 rule \u2463)`);let I=(C.rows[1]-C.rows[0])*S;P<r.pieces.length-1?(I%4!==0&&ke(`${G}: byte count ${I} of a middle piece's row range is not a multiple of ${4} (no padding allowed \u2014 rule \u2463)`),M.record.length!==I&&ke(`${G}: block length ${M.record.length} of a middle piece differs from the byte count ${I} of its row range (no padding allowed)`)):Fl(M.record,I,G),u.push({id:M.record.id,part:M.part,offset:M.record.offset,length:M.record.length,rows:[C.rows[0],C.rows[1]],payloadBytes:I})}}if(i.scale==="forbidden")return{encoding:s,blocks:u,origin:a};let p=s.rowAxis??0,f=s.groupSize??0;i.rowAxes.some(S=>S===p)||ke(`${e}: rowAxis of codec '${s.codec}' must be ${i.rowAxes.join(" / ")} only (declared ${p} \u2014 container-v1 \xA76.3)`),(n.length===0||p===1&&n.length<2)&&ke(`${e}: rowAxis ${p} needs a higher rank than the declared shape [${n.join(",")}]`);let m=n[p];m===0&&ke(`${e}: quantized weights with 0 rows (shape[${p}] = 0) are not accepted (declared shape [${n.join(",")}] \u2014 there is not a single quantized row)`);let g=zm(n,p);i.grouping==="channel"&&f!==jm(g)&&ke(`${e}: codec '${s.codec}' is per-channel, so groupSize MUST equal the row length ${jm(g)} (declared ${f})`),i.grouping==="group"&&((!rO(f)||f<Dm)&&ke(`${e}: groupSize ${f} is not a power of two that is at least ${Dm}`),g%f!==0&&ke(`${e}: row length ${g} (= numel / shape[${p}]) is not divisible by groupSize ${f}`));let y=s.scale;y===void 0&&ke(`${e}: codec '${s.codec}' requires a scale`);let h=po(n,p,f),b=aO(s.codec,Wk(h),`${e} scale`),k;if(y.pieces===void 0){let S=o(y.block,`${e} scale`);Fl(S.record,b,`${e} scale`),k={id:S.record.id,part:S.part,offset:S.record.offset,length:S.record.length,rows:[0,m],payloadBytes:b}}else k=iO(e,r.pieces!==void 0,u,y.pieces,{rowCount:m,rowBytes:h[1]*Ti(s.codec),payload:b,locate:o});if(s.zeroPoint===void 0)return{encoding:s,blocks:u,scale:k,origin:a};let x=o(s.zeroPoint.block,`${e} zeroPoint`),v={id:x.record.id,part:x.part,offset:x.record.offset,length:x.record.length,rows:[0,m],payloadBytes:x.record.length};return{encoding:s,blocks:u,scale:k,zeroPoint:v,origin:a}},jk=(e,t)=>{let n=Object.create(null);for(let[r,o]of Object.entries(e.declaration.initializers)){if(o.shared){n[r]={shared:!0};continue}let a=e.supplies.get(r);a===void 0&&ke(`graph '${t}' initializer '${r}': no weight supply (a krg alone cannot build a Session)`);let{codec:s,groupSize:i,rowAxis:d}=a.encoding;n[r]={storage:{codec:s,...i===void 0?{}:{groupSize:i},...d===void 0?{}:{rowAxis:d}}}}return{...e.declaration,initializers:n}},zk=(e,t)=>{for(let n=0;n<e.byteLength;n+=1){let r=e[n];(!(r&3)||!(r&12)||!(r&48)||!(r&192))&&ke(`${t}: ternary payload has code 0 (outside the ternary range) (byte ${n})`)}},qk=e=>{let{graphs:t,constants:n,binding:r,locate:o}=e,a=new Map;for(let i of n)a.set(`${i.graph}/${i.initializer}`,i);let s=Object.create(null);for(let[i,d]of Object.entries(t)){let c=new Map;for(let[l,u]of Object.entries(d.initializers)){if(u.shared)continue;let p=`graph '${i}' initializer '${l}'`,f=d.values[l],m=f.shape.map(Number),g=a.get(`${i}/${l}`);if(g!==void 0){c.set(l,Uk(p,f.dtype,m,{block:g.block,encoding:g.encoding},o,"const"));continue}let y=r!==void 0&&Object.hasOwn(r,i)?r[i]:void 0,h=y!==void 0&&Object.hasOwn(y,l)?y[l]:void 0;if(h===void 0){if(r===void 0)continue;return ke(`${p}: no supply in the binding table`)}c.set(l,Uk(p,f.dtype,m,h,o,"model"))}s[i]={declaration:d,supplies:c}}return s},Kk=(e,t)=>{let n=new Map(e.const.blocks.map(a=>[a.id,a])),r=new Map((t?.blocks??[]).map(a=>[a.id,a])),o=(a,s)=>{let i=n.get(a);if(i!==void 0)return{part:1,record:i};let d=r.get(a);return d!==void 0?{part:d.part,record:d}:ke(`${s}: undeclared block '${a}'`)};return qk({graphs:e.graphs,constants:e.const.constants,binding:t?.binding,locate:o})};var cr=class extends Error{constructor(t){super(t),this.name="DimError"}},Hk="[A-Za-z_][A-Za-z0-9_]*",dO=new RegExp(`^${Hk}$`),cO=new RegExp(`^(\\d+)?(${Hk})(?:\\+(\\d+))?$`),Gi=e=>dO.test(e),Vk=(e,t,n)=>{if(e===void 0)return n;if(e.startsWith("0"))return;let r=Number(e);if(!(!Number.isSafeInteger(r)||r<t))return r},Vm=e=>{let t=cO.exec(e);if(t===null)return;let n=t[2];if(n===void 0)return;let r=Vk(t[1],2,1),o=Vk(t[3],1,0);if(!(r===void 0||o===void 0))return{coeff:r,sym:n,offset:o}},Sn=e=>{let t=Vm(e);if(t===void 0)throw new cr(`Dimension expression '${e}' does not match the canonical grammar coeff\xB7sym+offset`);return t},lO=e=>{let{coeff:t,sym:n,offset:r}=e;if(!Gi(n))throw new cr(`Invalid symbol name '${n}'`);if(!Number.isSafeInteger(t)||t<1)throw new cr(`Invalid coefficient ${t}`);if(!Number.isSafeInteger(r)||r<0)throw new cr(`Invalid offset ${r}`);return`${t===1?"":t}${n}${r===0?"":`+${r}`}`},Wl=(e,t)=>{if(!Object.hasOwn(t,e.sym))throw new cr(`Symbol '${e.sym}' is not bound`);let n=t[e.sym];if(typeof n!="number"||!Number.isSafeInteger(n)||n<0)throw new cr(`Symbol '${e.sym}' is bound to ${String(n)}, which is not a non-negative integer`);let r=e.coeff*n+e.offset;if(!Number.isSafeInteger(r))throw new cr(`Value of dimension ${lO(e)} exceeds the safe integer range`);return r},Ul=(e,t)=>{if(!Number.isSafeInteger(t)||t<0)return;let n=t-e.offset;if(!(n<0||n%e.coeff!==0))return n/e.coeff};var re=class extends Error{constructor(t){super(t),this.name="IrError"}},Hm="karume-ir",uO=2,pO=["format","version","requires","symbols","inputs","outputs","initializers","values","nodes"],fO=["states"],Un=["f32","i32","bool"],Xk=["f32"],mO=["f16"],Yk=4,gO=new Set(["f32","i32"]),Zm=e=>Un.some(t=>t===e),hO=e=>Xk.some(t=>t===e),yO=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),xn=(e,t)=>{if(!yO(e))throw new re(`${t}: is not an object`);return e},as=(e,t)=>{if(!Array.isArray(e))throw new re(`${t}: is not an array`);let n=e;for(let r=0;r<n.length;r+=1)if(!Object.hasOwn(n,r))throw new re(`${t}[${r}] is missing (a hole in a sparse array)`);return n},_n=(e,t)=>{if(typeof e!="string"||e.length===0)throw new re(`${t}: is not a non-empty string`);return e},Ym=(e,t)=>{let n=as(e,t).map((o,a)=>_n(o,`${t}[${a}]`)),r=new Set;for(let o of n){if(r.has(o))throw new re(`${t}: '${o}' is duplicated`);r.add(o)}return n},ca=(e,t,n,r)=>{for(let o of t)if(!Object.hasOwn(e,o))throw new re(`${r}: required key '${o}' is missing`);for(let o of Object.keys(e))if(!t.includes(o)&&!n.includes(o))throw new re(`${r}: unknown key '${o}'`)},Qk=(e,t)=>{let n=_n(e,t);if(!Zm(n))throw new re(`${t}: semantic dtype '${n}' is outside the vocabulary (${Un.join(" / ")})`);return n},Xm=(e,t,n)=>as(e,n).map((r,o)=>{let a=`${n}[${o}]`;if(typeof r=="number"){if(!Number.isSafeInteger(r)||r<0)throw new re(`${a}: dimension ${r} is not a non-negative integer`);return r}if(typeof r!="string")throw new re(`${a}: dimension is neither a number nor a string`);let s=Vm(r);if(s===void 0)throw new re(`${a}: dimension expression '${r}' does not match the canonical grammar coeff\xB7sym+offset`);if(!t.has(s.sym))throw new re(`${a}: symbol '${s.sym}' is not declared in graph.symbols`);return r}),bO=(e,t)=>{let n=_n(e,t);if(mO.some(r=>r===n))throw new re(`${t}: state slot dtype '${n}' is not supported (a reserved dtype \u2014 declare the slot f32; the f16 storage of a full slot is the Session option fullStateStorage)`);if(!hO(n))throw new re(`${t}: state slot dtype '${n}' is outside the vocabulary (${Xk.join(" / ")})`);return n},wO=(e,t,n)=>{let r=xn(e,n);ca(r,["dtype","shape"],["external"],n);let o=bO(r.dtype,`${n}.dtype`),a=Xm(r.shape,t,`${n}.shape`);if(Object.hasOwn(r,"external")&&r.external!==!0)throw new re(`${n}.external: ${JSON.stringify(r.external)} cannot be written (the absence of the field means 'allocate it yourself' \u2014 write true only when it is borrowed)`);let s=Object.hasOwn(r,"external");if(a.length<1||a.length>Yk)throw new re(`${n}.shape: rank ${a.length} is outside 1..${Yk} (a concrete fixed-rank shape including capacity MUST)`);return a.forEach((i,d)=>{if(typeof i=="number"&&i<1)throw new re(`${n}.shape[${d}]: dimension ${i} is not a positive integer (no capacity can be allocated)`)}),{dtype:o,shape:a,external:s}},kO=(e,t,n)=>{let r=Object.create(null);if(!Object.hasOwn(e,"states"))return r;for(let[o,a]of Object.entries(xn(e.states,`${n}.states`))){_n(o,`${n}.states key`);let s=_n(a,`${n}.states['${o}']`);if(!Object.hasOwn(t,s))throw new re(`${n}.states['${o}']: state slot '${s}' is not declared in graph.states`);r[o]=s}return r};var $O=(e,t,n)=>{let r=xn(e,"graph");ca(r,pO,fO,"graph");let o=r.format;if(o!==Hm)throw new re(`graph.format is not '${Hm}': ${JSON.stringify(o)}`);let a=r.version;if(a!==t)throw new re(`graph.version is not ${t}: ${JSON.stringify(a)}`);let s=xn(r.requires,"graph.requires");ca(s,["ops"],[],"graph.requires");let i=Ym(s.ops,"graph.requires.ops"),d=Ym(r.symbols,"graph.symbols");for(let h of d)if(!Gi(h))throw new re(`graph.symbols: invalid symbol name '${h}'`);let c=new Set(d),l=as(r.inputs,"graph.inputs").map((h,b)=>{let k=`graph.inputs[${b}]`,x=xn(h,k);return ca(x,["name","dtype","shape"],[],k),{name:_n(x.name,`${k}.name`),dtype:Qk(x.dtype,`${k}.dtype`),shape:Xm(x.shape,c,`${k}.shape`)}}),u=Ym(r.outputs,"graph.outputs"),p=Object.create(null);for(let[h,b]of Object.entries(xn(r.values,"graph.values"))){_n(h,"value name in graph.values");let k=`graph.values['${h}']`,x=xn(b,k);ca(x,["dtype","shape"],[],k),p[h]={dtype:Qk(x.dtype,`${k}.dtype`),shape:Xm(x.shape,c,`${k}.shape`)}}let f=Object.create(null);for(let[h,b]of Object.entries(xn(r.initializers,"graph.initializers"))){_n(h,"initializer name in graph.initializers");let k=`graph.initializers['${h}']`;f[h]=n(xn(b,k),k)}let m=Object.create(null);if(Object.hasOwn(r,"states"))for(let[h,b]of Object.entries(xn(r.states,"graph.states")))_n(h,"slot name in graph.states"),m[h]=wO(b,c,`graph.states['${h}']`);let g=as(r.nodes,"graph.nodes").map((h,b)=>{let k=`graph.nodes[${b}]`,x=xn(h,k);return ca(x,["op","ins","outs","attrs"],["states"],k),{op:_n(x.op,`${k}.op`),ins:as(x.ins,`${k}.ins`).map((v,S)=>_n(v,`${k}.ins[${S}]`)),outs:as(x.outs,`${k}.outs`).map((v,S)=>_n(v,`${k}.outs[${S}]`)),attrs:xn(x.attrs,`${k}.attrs`),states:kO(x,m,k)}});vO(d,l,m,p);let y=SO(l,Object.keys(f),g,u);return xO(l,Object.keys(f),p,g,y),_O(m,p,y,g),AO(i,g),{format:Hm,version:t,requires:{ops:i},symbols:d,inputs:l,outputs:u,initializers:f,values:p,states:m,nodes:g}};var Jm=e=>$O(e,uO,(t,n)=>{if(ca(t,[],["shared"],n),!Object.hasOwn(t,"shared"))return{shared:!1};if(t.shared!==!0)throw new re(`${n}.shared: ${JSON.stringify(t.shared)} cannot be written (write true only when it is borrowed)`);return{shared:!0}});var Qm=(e,t)=>{for(let n of e)typeof n=="string"&&t.add(Sn(n).sym)},vO=(e,t,n,r)=>{let o=new Set;for(let s of t)Qm(s.shape,o);let a=new Set;for(let s of Object.values(n))Qm(s.shape,a);for(let s of e)if(!o.has(s)&&!a.has(s))throw new re(`graph.symbols: '${s}' does not appear at a dimension position of an input shape / states shape \u2014 it cannot be bound`);for(let[s,i]of Object.entries(r)){let d=new Set;Qm(i.shape,d);for(let c of d)if(!(!a.has(c)||o.has(c)))throw new re(`graph.values['${s}']: states-only symbol '${c}' appears in a value shape (only bindings from inputs resolve value shapes)`)}},SO=(e,t,n,r)=>{let o=new Set,a=(s,i)=>{if(o.has(s))throw new re(`${i}: value '${s}' is defined twice (violates SSA single assignment)`);o.add(s)};for(let s of e)a(s.name,"graph.inputs");for(let s of t)a(s,"graph.initializers");n.forEach((s,i)=>{let d=`graph.nodes[${i}] (${s.op})`;for(let c of s.ins)if(!o.has(c))throw new re(`${d}: input '${c}' is undefined (forward reference or undeclared)`);for(let c of s.outs)a(c,d)});for(let s of r)if(!o.has(s))throw new re(`graph.outputs: '${s}' is undefined`);return o},xO=(e,t,n,r,o)=>{let a=new Set(e.map(s=>s.name));for(let s of Object.keys(n)){if(a.has(s))throw new re(`graph.values['${s}']: inputs are declared in inputs[] (double declaration)`);if(!o.has(s))throw new re(`graph.values['${s}']: declaration not defined by any node`)}for(let s of t){if(!Object.hasOwn(n,s))throw new re(`graph.initializers['${s}']: no dtype/shape declaration in values`);if(!gO.has(n[s].dtype))throw new re(`graph.values['${s}']: initializer semantic dtype '${n[s].dtype}' is outside the vocabulary (f32 / i32 only)`);if(n[s].shape.some(i=>typeof i!="number"))throw new re(`graph.values['${s}']: symbolic dimensions cannot be used in an initializer shape`)}for(let s of r)for(let i of s.outs)if(!Object.hasOwn(n,i))throw new re(`graph.values: no dtype/shape declaration for node output '${i}'`)},_O=(e,t,n,r)=>{for(let a of Object.keys(e))if(n.has(a)||Object.hasOwn(t,a))throw new re(`graph.states['${a}']: same name as a value (state slots are a separate namespace from values \u2014 the mix-up is rejected)`);let o=new Set;for(let a of r)for(let s of Object.values(a.states))o.add(s);for(let a of Object.keys(e))if(!o.has(a))throw new re(`graph.states['${a}']: declaration not referenced by any node`)},AO=(e,t)=>{let n=new Set(t.map(s=>s.op)),r=new Set(e),o=[...n].filter(s=>!r.has(s)).sort(),a=[...r].filter(s=>!n.has(s)).sort();if(o.length>0||a.length>0)throw new re(`graph.requires.ops does not match the set of ops used: undeclared [${o.join(", ")}] / surplus [${a.join(", ")}]`)};var Jk=["weight","scale","zero-point","asset"];function F(e){throw new K(e)}var Ue=(e,t)=>(Nl(e)||F(`${t} is not an object`),e),la=(e,t)=>(Array.isArray(e)||F(`${t} is not an array`),e),rn=(e,t)=>((typeof e!="string"||e.length===0)&&F(`${t} is not a non-empty string`),e),on=(e,t)=>((typeof e!="number"||!Number.isSafeInteger(e)||e<0)&&F(`${t} is not a non-negative safe integer: ${String(e)}`),e),jl=(e,t)=>{let n=on(e,t);return n===0&&F(`${t} is 0`),n},wt=(e,t,n,r)=>{for(let o of t)Object.hasOwn(e,o)||F(`${r}.${o} is missing`);for(let o of Object.keys(e))!t.includes(o)&&!n.includes(o)&&F(`${r}: unknown key '${o}'`)},RO=(e,t)=>la(e,t).map((n,r)=>rn(n,`${t}[${r}]`)),eg=(e,t)=>{let n=RO(e,t),r=new Set;for(let o of n)r.has(o)&&F(`${t}: '${o}' is duplicated`),r.add(o);return n},mo=(e,t)=>((typeof e!="string"||!Bk.test(e))&&F(`${t} is not a sha256 (64 lowercase hex characters): ${String(e)}`),e),go=async e=>{let t=await crypto.subtle.digest("SHA-256",e);return Array.from(new Uint8Array(t),n=>n.toString(16).padStart(2,"0")).join("")},fo=(e,t)=>{let n=rn(e,t);return Cm.test(n)||F(`${t}: block id '${n}' is outside the vocabulary (${Cm})`),n},t2=(e,t)=>e.length===t.length&&e.every((n,r)=>n===t[r]),n2=(e,t)=>{let n=la(e,t).map((o,a)=>{let s=`${t}[${a}]`,i=Ue(o,s);wt(i,["block","rows"],[],s);let d=la(i.rows,`${s}.rows`);d.length!==2&&F(`${s}.rows length is not 2`);let c=on(d[0],`${s}.rows[0]`),l=on(d[1],`${s}.rows[1]`);return l<=c&&F(`${s}.rows [${c}, ${l}) is an empty range`),{block:fo(i.block,`${s}.block`),rows:[c,l]}});n.length<2&&F(`${t} must have 2 or more entries (write 'block' for one)`);let r=0;for(let[o,a]of n.entries())a.rows[0]!==r&&F(`${t}[${o}]: does not continue from row ${r} (declared ${a.rows[0]})`),r=a.rows[1];return n},r2=e=>e.map(t=>({block:t.block,rows:[t.rows[0],t.rows[1]]})),e2=["blockElements","blockBytes","alignBytes"],o2=(e,t)=>{let n=Ue(e,t);wt(n,["codec","packing"],["rowAxis","groupSize","scale","zeroPoint"],t);let r=rn(n.codec,`${t}.codec`);Wm(r)||F(`${t}.codec: codec '${r}' is not in the ledger (ledger: ${Um.join(" / ")})`);let o=uo(r),a=Ue(n.packing,`${t}.packing`);wt(a,e2,[],`${t}.packing`);let s={blockElements:jl(a.blockElements,`${t}.packing.blockElements`),blockBytes:jl(a.blockBytes,`${t}.packing.blockBytes`),alignBytes:jl(a.alignBytes,`${t}.packing.alignBytes`)};for(let g of e2)s[g]!==o.packing[g]&&F(`${t}.packing.${g}: the ledger of codec '${r}' has ${o.packing[g]} but the declaration has ${s[g]} (an asset written with a different version of the ledger)`);let i=o.scale==="required";for(let g of["rowAxis","groupSize","scale"])i&&!Object.hasOwn(n,g)&&F(`${t}.${g}: codec '${r}' is quantized, so it is required`),!i&&Object.hasOwn(n,g)&&F(`${t}.${g}: codec '${r}' is not quantized, so it cannot be written`);if(o.zeroPoint==="forbidden"&&Object.hasOwn(n,"zeroPoint")&&F(`${t}.zeroPoint: codec '${r}' cannot have a zeroPoint`),!i)return{codec:r,packing:s};let d=on(n.rowAxis,`${t}.rowAxis`);d!==0&&d!==1&&F(`${t}.rowAxis must be 0 or 1 (declared ${d})`);let c=jl(n.groupSize,`${t}.groupSize`),l=Ue(n.scale,`${t}.scale`);wt(l,["dtype"],["block","pieces"],`${t}.scale`);let u=rn(l.dtype,`${t}.scale.dtype`);Lm.some(g=>g===u)||F(`${t}.scale.dtype is not in the accepted set (${Lm.join(" / ")}): ${u}`),u!==o.scaleDtype&&F(`${t}.scale.dtype is not in the accepted set of codec '${r}' (${String(o.scaleDtype)} steps): ${u}`);let p=Object.hasOwn(l,"block");p===Object.hasOwn(l,"pieces")&&F(`${t}.scale: write exactly one of 'block' (one block) and 'pieces' (split scale)`);let f={codec:r,packing:s,rowAxis:d,groupSize:c,scale:p?{block:fo(l.block,`${t}.scale.block`),dtype:u}:{pieces:n2(l.pieces,`${t}.scale.pieces`),dtype:u}};if(!Object.hasOwn(n,"zeroPoint"))return f;let m=Ue(n.zeroPoint,`${t}.zeroPoint`);return wt(m,["block"],[],`${t}.zeroPoint`),{...f,zeroPoint:{block:fo(m.block,`${t}.zeroPoint.block`)}}},PO=e=>({codec:e.codec,packing:{blockElements:e.packing.blockElements,blockBytes:e.packing.blockBytes,alignBytes:e.packing.alignBytes},...e.rowAxis===void 0?{}:{rowAxis:e.rowAxis},...e.groupSize===void 0?{}:{groupSize:e.groupSize},...e.scale===void 0?{}:{scale:e.scale.pieces===void 0?{block:e.scale.block,dtype:e.scale.dtype}:{pieces:r2(e.scale.pieces),dtype:e.scale.dtype}},...e.zeroPoint===void 0?{}:{zeroPoint:{block:e.zeroPoint.block}}}),a2=(e,t)=>{e.offset%64!==0&&F(`${t}: offset ${e.offset} is not a multiple of ${64}`),e.length===0&&F(`${t}: length is 0`),e.length%4!==0&&F(`${t}: length ${e.length} is not a multiple of ${4}`),e.length>33554432&&F(`${t}: length ${e.length} exceeds the block limit ${33554432}`)},s2=(e,t,n)=>{let r=[...e].sort((a,s)=>a.offset-s.offset),o=0;for(let a of r)a.offset<o&&F(`${n}: block '${a.id}' overlaps the previous block`),o=a.offset+a.length,o>t&&F(`${n}: block '${a.id}' runs past the region length ${t} (end ${o})`)},EO=(e,t)=>{let n=Ue(e,t);return wt(n,["id","offset","length","sha256"],[],t),{id:fo(n.id,`${t}.id`),offset:on(n.offset,`${t}.offset`),length:on(n.length,`${t}.length`),sha256:mo(n.sha256,`${t}.sha256`)}},OO=(e,t)=>{let n=Ue(e,t);wt(n,["id","part","offset","length","sha256","role"],[],t);let r=rn(n.role,`${t}.role`);return Jk.some(o=>o===r)||F(`${t}.role is none of ${Jk.join(" / ")}: ${r}`),{id:fo(n.id,`${t}.id`),part:on(n.part,`${t}.part`),offset:on(n.offset,`${t}.offset`),length:on(n.length,`${t}.length`),sha256:mo(n.sha256,`${t}.sha256`),role:r}},BO=["format","version","capabilities","graphs","const"],i2=(e,t,n)=>{let r=rn(e.format,`${n}.format`);r!==t&&F(`${n}.format is not '${t}': ${r}`),e.version!==1&&F(`${n}.version is not 1: ${String(e.version)}`)},d2=e=>{let t="graphDescriptor",n=Ue(Mm(e,t,lo,F),t);wt(n,BO,[],t),i2(n,"karume-container",t);let r=Ue(n.capabilities,`${t}.capabilities`);wt(r,["ops","features"],[],`${t}.capabilities`);let o=eg(r.ops,`${t}.capabilities.ops`),a=eg(r.features,`${t}.capabilities.features`);a.length>0&&F(`${t}.capabilities.features: unknown features [${a.join(", ")}] (the first edition allows only an empty array)`);let s=Ue(n.graphs,`${t}.graphs`),i=Object.keys(s);i.length===0&&F(`${t}.graphs is empty`),i.length>Pm&&F(`${t}.graphs count ${i.length} exceeds the limit ${Pm}`);let d=Object.create(null);for(let g of i){Bm.test(g)||F(`${t}.graphs: graph name '${g}' is outside the vocabulary (${Bm})`);try{d[g]=Jm(s[g])}catch(y){throw y instanceof re&&F(`${t}.graphs['${g}']: ${y.message}`),y}}let c=dr(new Set(i.flatMap(g=>d[g].requires.ops)));t2(dr(o),c)||F(`${t}.capabilities.ops [${o.join(", ")}] does not match the union of requires.ops over graphs [${c.join(", ")}]`);let l=Ue(n.const,`${t}.const`);wt(l,["length","blocks","constants"],[],`${t}.const`);let u=on(l.length,`${t}.const.length`),p=la(l.blocks,`${t}.const.blocks`).map((g,y)=>EO(g,`${t}.const.blocks[${y}]`)),f=la(l.constants,`${t}.const.constants`).map((g,y)=>{let h=`${t}.const.constants[${y}]`,b=Ue(g,h);return wt(b,["graph","initializer","block","encoding"],[],h),{graph:rn(b.graph,`${h}.graph`),initializer:rn(b.initializer,`${h}.initializer`),block:fo(b.block,`${h}.block`),encoding:o2(b.encoding,`${h}.encoding`)}}),m={format:"karume-container",version:1,capabilities:{ops:o,features:a},graphs:d,const:{length:u,blocks:p,constants:f}};return CO(m),m},CO=e=>{let t="graphDescriptor.const",n=e.const;n.length>Bi&&F(`${t}.length ${n.length} exceeds the part length ceiling ${Bi}`),n.blocks.length>da&&F(`${t}.blocks count exceeds the limit ${da}`);let r=new Set,o=-1;for(let[d,c]of n.blocks.entries()){let l=`${t}.blocks[${d}]`;r.has(c.id)&&F(`${l}: block id '${c.id}' is duplicated`),r.add(c.id),a2(c,l),c.offset<=o&&F(`${l}: offset ${c.offset} is not in ascending order`),o=c.offset}s2(n.blocks,n.length,t);let a=new Set,s=(d,c)=>{r.has(d)||F(`${c}: block '${d}' is not in the const index`),a.has(d)&&F(`${c}: block '${d}' is bound twice (1 block \u2264 1 binding)`),a.add(d)},i=new Set;for(let[d,c]of n.constants.entries()){let l=`${t}.constants[${d}]`,u=Object.hasOwn(e.graphs,c.graph)?e.graphs[c.graph]:void 0;u===void 0&&F(`${l}.graph: undeclared graph '${c.graph}'`);let p=u.initializers[c.initializer];p===void 0&&F(`${l}.initializer: graph '${c.graph}' has no initializer '${c.initializer}'`),p.shared&&F(`${l}: '${c.initializer}' is a shared declaration (it borrows the lender's weights), so it cannot be supplied as a const`);let f=`${c.graph}/${c.initializer}`;i.has(f)&&F(`${l}: (graph, initializer) = ('${c.graph}', '${c.initializer}') is duplicated`),i.add(f),s(c.block,l),c.encoding.scale!==void 0&&(c.encoding.scale.pieces!==void 0&&F(`${l}.encoding.scale: a const cannot have a split scale (a const has no pieces \u2014 rule \u2462)`),s(c.encoding.scale.block,`${l}.encoding.scale`)),c.encoding.zeroPoint!==void 0&&s(c.encoding.zeroPoint.block,`${l}.encoding.zeroPoint`)}for(let d of r)a.has(d)||F(`${t}: block '${d}' is not referenced from anywhere (surplus)`)};var TO=["format","version","codecs","parts","blocks","binding","assets","provenance"],tg=["notice","upstreamRevision","writer"],IO=(e,t)=>{let n=Ue(e,t);wt(n,["encoding"],["block","pieces"],t);let r=o2(n.encoding,`${t}.encoding`),o=Object.hasOwn(n,"block"),a=Object.hasOwn(n,"pieces");return o===a&&F(`${t}: write exactly one of 'block' (one whole block) and 'pieces' (row split)`),o?{block:fo(n.block,`${t}.block`),encoding:r}:{pieces:n2(n.pieces,`${t}.pieces`),encoding:r}},c2=e=>{let t="modelDescriptor",n=Ue(Mm(e,t,lo,F),t);wt(n,TO,[],t),i2(n,"karume-model",t);let r=eg(n.codecs,`${t}.codecs`).map(f=>(Wm(f)||F(`${t}.codecs: codec '${f}' is not in the ledger (ledger: ${Um.join(" / ")})`),f)),o=la(n.parts,`${t}.parts`).map((f,m)=>{let g=`${t}.parts[${m}]`,y=Ue(f,g);return wt(y,["index","length","sha256"],[],g),{index:on(y.index,`${g}.index`),length:on(y.length,`${g}.length`),sha256:mo(y.sha256,`${g}.sha256`)}}),a=la(n.blocks,`${t}.blocks`).map((f,m)=>OO(f,`${t}.blocks[${m}]`)),s=Ue(n.binding,`${t}.binding`),i=Object.create(null);for(let f of Object.keys(s)){let m=`${t}.binding['${f}']`,g=Object.create(null);for(let[y,h]of Object.entries(Ue(s[f],m)))g[rn(y,`${m} key`)]=IO(h,`${m}['${y}']`);i[f]=g}let d=Ue(n.assets,`${t}.assets`),c=Object.create(null);for(let[f,m]of Object.entries(d)){let g=`${t}.assets['${f}']`;rn(f,`${t}.assets key`);let y=Ue(m,g);wt(y,["block","role","length"],[],g),c[f]={block:fo(y.block,`${g}.block`),role:rn(y.role,`${g}.role`),length:on(y.length,`${g}.length`)}}let l=Ue(n.provenance,`${t}.provenance`);wt(l,["license"],tg,`${t}.provenance`);let u={license:rn(l.license,`${t}.provenance.license`),...Object.fromEntries(tg.filter(f=>Object.hasOwn(l,f)).map(f=>[f,rn(l[f],`${t}.provenance.${f}`)]))},p={format:"karume-model",version:1,codecs:r,parts:o,blocks:a,binding:i,assets:c,provenance:u};return l2(p),p},NO=e=>{let t=e.encoding.scale;return{weights:e.block!==void 0?[e.block]:e.pieces.map(n=>n.block),scales:t===void 0?[]:t.pieces===void 0?[t.block]:t.pieces.map(n=>n.block),zeroPoint:e.encoding.zeroPoint?.block}},l2=e=>{let t="modelDescriptor";e.parts.length===0&&F(`${t}.parts is empty (part 1 = the const region is always declared, even with length 0)`),e.parts.length>Rm&&F(`${t}.parts count exceeds the limit ${Rm}`),e.blocks.length>da&&F(`${t}.blocks count exceeds the limit ${da}`);let n=new Map;for(let[l,u]of e.parts.entries()){let p=`${t}.parts[${l}]`;u.index!==l+1&&F(`${p}.index is not ${l+1}: ${u.index}`),u.length>Bi&&F(`${p}.length ${u.length} exceeds the part length ceiling ${Bi}`),n.set(u.index,u.length)}let r=new Map,o=new Map;for(let[l,u]of e.blocks.entries()){let p=`${t}.blocks[${l}]`;r.has(u.id)&&F(`${p}: block id '${u.id}' is duplicated`),r.set(u.id,u),u.part<2&&F(`${p}.part is less than 2 (part 0 is reserved for the descriptors, part 1 for the const region)`),n.has(u.part)||F(`${p}.part: undeclared part ${u.part}`),a2(u,p);let f=o.get(u.part);f===void 0?o.set(u.part,[u]):f.push(u)}for(let[l,u]of o)s2(u,n.get(l)??0,`${t} part ${l}`);let a=new Set,s=(l,u,p)=>{let f=r.get(l);return f===void 0&&F(`${p}: block '${l}' is not in the index`),f.role!==u&&F(`${p}: block '${l}' has role '${f.role}' ('${u}' is required)`),a.has(l)&&F(`${p}: block '${l}' is bound twice (1 block \u2264 1 binding)`),a.add(l),f},i=new Set;for(let[l,u]of Object.entries(e.binding))for(let[p,f]of Object.entries(u)){let m=`${t}.binding['${l}']['${p}']`;i.add(f.encoding.codec);let g=NO(f),h=g.weights.map((b,k)=>s(b,"weight",`${m}${f.pieces===void 0?"":`.pieces[${k}]`}`).part)[0];for(let[b,k]of g.scales.entries()){let x=`${m}.encoding.scale${f.encoding.scale?.pieces===void 0?"":`.pieces[${b}]`}`,v=s(k,"scale",x).part;v!==h&&F(`${x}: scale is in part ${v}, the first data block in part ${h} (same part MUST)`)}if(g.zeroPoint!==void 0){let b=s(g.zeroPoint,"zero-point",`${m}.encoding.zeroPoint`).part;b!==h&&F(`${m}.encoding.zeroPoint: zeroPoint is in part ${b}, the first data block in part ${h} (same part MUST)`)}}for(let[l,u]of Object.entries(e.assets)){let p=`${t}.assets['${l}']`,f=s(u.block,"asset",p);Im(u.length,4)!==f.length&&F(`${p}.length: logical length ${u.length} rounded up to a multiple of ${4} differs from block '${u.block}' length ${f.length}`)}for(let l of r.keys())a.has(l)||F(`${t}: block '${l}' is not referenced from anywhere (surplus)`);let d=dr(e.codecs),c=dr(i);t2(d,c)||F(`${t}.codecs [${d.join(", ")}] does not match the codec set of the binding table [${c.join(", ")}]`)},u2=(e,t)=>{let n=e.parts[0];n.length!==t.const.length&&F(`part 1 length ${n.length} differs from the graph descriptor const.length ${t.const.length}`),t.const.blocks.length+e.blocks.length>da&&F(`block count (const ${t.const.blocks.length} + weights ${e.blocks.length}) exceeds the limit ${da}`);let r=new Set(t.const.blocks.map(a=>a.id));for(let a of e.blocks)r.has(a.id)&&F(`block id '${a.id}' collides between the const index and the model index (disjoint sets MUST)`);let o=new Set(t.const.constants.map(a=>`${a.graph}/${a.initializer}`));for(let a of Object.keys(e.binding))Object.hasOwn(t.graphs,a)||F(`modelDescriptor.binding: undeclared graph '${a}'`);for(let[a,s]of Object.entries(t.graphs)){let i=Object.hasOwn(e.binding,a)?e.binding[a]:{},d=dr(Object.entries(s.initializers).filter(([p,f])=>!f.shared&&!o.has(`${a}/${p}`)).map(([p])=>p)),c=dr(Object.keys(i)),l=d.filter(p=>!Object.hasOwn(i,p)),u=c.filter(p=>!d.includes(p));(l.length>0||u.length>0)&&F(`Binding table of graph '${a}' does not match the initializer declarations: missing [${l.join(", ")}] / surplus [${u.join(", ")}] (shared declarations and const supplies are not listed in the binding table)`)}},ua=e=>{l2(e);let t=Dk({format:"karume-model",version:1,codecs:dr(e.codecs),parts:[...e.parts].sort((n,r)=>n.index-r.index).map(n=>({index:n.index,length:n.length,sha256:n.sha256})),blocks:[...e.blocks].sort((n,r)=>n.part-r.part||n.offset-r.offset).map(n=>({id:n.id,part:n.part,offset:n.offset,length:n.length,sha256:n.sha256,role:n.role})),binding:Ci(e.binding,n=>Ci(n,r=>({...r.block===void 0?{pieces:r2(r.pieces)}:{block:r.block},encoding:PO(r.encoding)}))),assets:Ci(e.assets,n=>({block:n.block,role:n.role,length:n.length})),provenance:{license:e.provenance.license,...Object.fromEntries(tg.filter(n=>e.provenance[n]!==void 0).map(n=>[n,e.provenance[n]]))}});return t.byteLength>lo&&F(`Model descriptor exceeds the limit of ${lo} bytes: ${t.byteLength}`),t};var ng=(e,t,n,r)=>{if(t+n>e.byteLength)throw new K(`${r}: ${t}..${t+n} runs past the length ${e.byteLength}`);return e.subarray(t,t+n)},GO=(e,t,n)=>{let r=Nm(t,n);if(e.byteLength!==r.totalLength)throw new K(`Single-form length ${e.byteLength} differs from ${r.totalLength} derived from the declarations`);let o=[t,...n],a=s=>{let i=o[s];if(i===void 0)throw new K(`part ${s} does not exist`);return i};return{partCount:o.length,verified:!1,partLength:a,read:(s,i,d)=>{if(i+d>a(s))throw new K(`part ${s}: ${i}..${i+d} runs past the part length`);return Promise.resolve(ng(e,r.offsets[s]+i,d,`part ${s}`))}}},MO=e=>{let t=n=>{let r=e[n];if(r===void 0)throw new K(`part ${n} does not exist`);return r};return{partCount:e.length,verified:!1,partLength:n=>t(n).byteLength,read:(n,r,o)=>Promise.resolve(ng(t(n),r,o,`part ${n}`))}},p2=async(e,t,n)=>{let r=mo(t.sha256,`${n} expected sha256`);if(e.byteLength!==t.length)throw new K(`${n} length ${e.byteLength} differs from the expected ${t.length}`);let o=await go(e);if(o!==r)throw new K(`${n} sha256 differs from the expected value (expected ${t.sha256} / actual ${o})`)},LO=e=>{if(e.kind==="source")return e.source;if(e.kind==="parts")return MO(e.parts);if(e.bytes.byteLength>Om)throw new K(`Single-form total of ${e.bytes.byteLength} bytes exceeds the limit ${Om} (read it in split form)`);return{partCount:1,verified:!1,partLength:()=>e.bytes.byteLength,read:(t,n,r)=>Promise.resolve(ng(e.bytes,n,r,"part 0"))}},ho=async(e,t)=>{let n=LO(e);if(n.partLength(0)<24)throw new K(`part 0 is shorter than ${24} bytes: ${n.partLength(0)}`);let r=Nk(await n.read(0,0,24)),o=Gk(r);if(n.partLength(0)<o)throw new K(`part 0 is shorter than ${o} bytes: ${n.partLength(0)}`);let a=await n.read(0,24,r.graphDescriptorLength);t!==void 0&&await p2(a,t.graph,"graph descriptor");let s=d2(a),i;if(r.kind==="model"){if(t!==void 0&&t.model===void 0)throw new K("krm but no expected values for the model descriptor were passed");let x=await n.read(0,24+r.graphDescriptorLength,r.modelDescriptorLength);t?.model!==void 0&&await p2(x,t.model,"model descriptor"),i=c2(x),u2(i,s)}else if(t?.model!==void 0)throw new K("krg but expected values for the model descriptor were passed");let d=Kk(s,i),c=i===void 0?[s.const.length]:i.parts.map(x=>x.length),l=e.kind==="bytes"?GO(e.bytes,o,c):n;if(l.partCount!==c.length+1)throw new K(`part count is ${l.partCount} but ${c.length+1} are declared`);if(e.kind!=="bytes"){if(l.partLength(0)!==o)throw new K(`part 0 length ${l.partLength(0)} differs from the declared ${o}`);for(let[x,v]of c.entries())if(l.partLength(x+1)!==v)throw new K(`part ${x+1} length ${l.partLength(x+1)} differs from the declared ${v}`)}let u=new Map;for(let x of s.const.blocks)u.set(x.id,{part:1,record:x});for(let x of i?.blocks??[])u.set(x.id,{part:x.part,record:x});let p=x=>{let v=u.get(x);if(v===void 0)throw new K(`Undeclared block '${x}'`);return v},f=async x=>{let v=p(x),S=await l.read(v.part,v.record.offset,v.record.length);if(S.byteLength!==v.record.length)throw new K(`block '${x}': fetched length ${S.byteLength} differs from the declared ${v.record.length}`);if(l.verified)return S;let _=await go(S);if(_!==v.record.sha256)throw new K(`block '${x}' sha256 differs from the declared value (declared ${v.record.sha256} / actual ${_})`);return S},m=new Map;for(let x of Object.values(d))for(let v of x.supplies.values())v.scale?.pieces!==void 0&&m.set(v.scale.id,v.scale.pieces);let g=async x=>{let v=m.get(x);if(v===void 0)return f(x);let S=new Uint8Array(new ArrayBuffer(v.reduce((A,P)=>A+P.length,0))),_=0;for(let A of v){let P=await f(A.id);S.set(P,_),_+=P.byteLength}return S},y=e.kind==="source"?void 0:"seek",h={verified:l.verified,cost:()=>y,read:async(x,v,S)=>{let _=p(x);Km(x,_.record.length,v,S);let A=await l.read(_.part,_.record.offset+v,S);if(A.byteLength!==S)throw new K(`block '${x}': fetched range length ${A.byteLength} differs from the requested ${S}`);return A}};return{header:r,graph:s,model:i,graphs:d,source:l,locate:p,readBlock:g,ranges:h,asset:x=>{let v=i!==void 0&&Object.hasOwn(i.assets,x)?i.assets[x]:void 0;if(v===void 0)throw new K(`Undeclared asset '${x}'`);let S=p(v.block),_;return{role:v.role,length:v.length,read:async(A,P)=>{if(!Number.isSafeInteger(A)||!Number.isSafeInteger(P))throw new K(`asset '${x}': range (offset ${A}, length ${P}) is not a safe integer`);if(A<0||P<0||A+P>v.length)throw new K(`asset '${x}': ${A}..${A+P} runs past the logical length ${v.length}`);if(l.verified){let C=await l.read(S.part,S.record.offset+A,P);if(C.byteLength!==P)throw new K(`asset '${x}': fetched length ${C.byteLength} differs from the requested ${P}`);return C}return _??=f(v.block),(await _).subarray(A,A+P)}}},extractGraph:async()=>{if(i===void 0)throw new K("krg extraction works only from a krm (a krg input cannot be an extraction source \u2014 \xA79)");let x=s.const.length,v=x===0?new Uint8Array(new ArrayBuffer(0)):await l.read(1,0,x);if(v.byteLength!==x)throw new K(`const region: fetched length ${v.byteLength} differs from the declared ${x}`);let S=await go(v);if(S!==i.parts[0].sha256)throw new K(`const region sha256 differs from the declared value (declared ${i.parts[0].sha256} / actual ${S})`);return Mk(a.slice(),v.slice())}}};var og={F32:4,F16:2,BF16:2,I8:1,U8:1,I32:4,U32:4,I64:8,BOOL:1},Se=class extends Error{constructor(t){super(t),this.name="SafetensorsError"}},ss=8,ag=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),DO=e=>Object.hasOwn(og,e),rg=(e,t,n)=>{if(typeof e!="number"||!Number.isSafeInteger(e)||e<0)throw new Se(`${t}: ${n} ${String(e)} is not a non-negative integer`);return e},FO=(e,t)=>{let n=1;for(let r of e)if(n*=r,!Number.isSafeInteger(n))throw new Se(`${t}: element count exceeds the safe integer range`);return n},WO=(e,t)=>t*og[e],UO=(e,t)=>{let n=`tensor '${e}'`;if(!ag(t))throw new Se(`${n}: header entry is not an object`);let r=t.dtype;if(typeof r!="string"||!DO(r))throw new Se(`${n}: unsupported dtype ${JSON.stringify(r)}`);if(!Array.isArray(t.shape))throw new Se(`${n}: shape is not an array`);let a=t.shape.map(u=>rg(u,n,"shape element"));if(!Array.isArray(t.data_offsets))throw new Se(`${n}: data_offsets is not an array`);let s=t.data_offsets;if(s.length!==2)throw new Se(`${n}: data_offsets has ${s.length} elements (2 required)`);let i=rg(s[0],n,"data_offsets"),d=rg(s[1],n,"data_offsets");if(d<i)throw new Se(`${n}: data_offsets are reversed [${i}, ${d})`);let c=FO(a,n),l=WO(r,c);if(d-i!==l)throw new Se(`${n}: size mismatch offsets=${d-i} expected=${l} (${r} [${a.join(",")}])`);return{name:e,dtype:r,shape:a,begin:i,end:d}},jO=(e,t)=>{let n=e.subarray(ss,ss+t),r;try{r=new TextDecoder("utf-8",{fatal:!0}).decode(n)}catch{throw new Se("Header is invalid UTF-8")}let o;try{o=JSON.parse(r)}catch(a){throw new Se(`Cannot parse the header JSON: ${String(a)}`)}if(!ag(o))throw new Se("Header JSON is not an object");return o},f2=e=>ArrayBuffer.isView(e)?e:new Uint8Array(e),zO=e=>{let t=f2(e);if(t.byteLength<ss)throw new Se(`Reading the header length needs the first ${ss} bytes (prefix is ${t.byteLength} bytes)`);let n=new DataView(t.buffer,t.byteOffset,t.byteLength).getBigUint64(0,!0);if(n>BigInt(Number.MAX_SAFE_INTEGER))throw new Se(`Header length ${n} exceeds the safe integer range`);return Number(n)},qO=(e,t)=>{if(!Number.isInteger(t)||t<0)throw new Se(`File length ${t} is not a non-negative integer`);if(t<ss)throw new Se(`File is too short: ${t} bytes (not even a header length)`);let n=f2(e),r=zO(n),o=ss+r;if(o>t)throw new Se(`Header length ${r} exceeds the file length ${t}`);if(n.byteLength<o)throw new Se(`Decoding the header needs the first ${o} bytes (prefix is ${n.byteLength} bytes)`);let a=jO(n,r),s=new Map,i=[];for(let[p,f]of Object.entries(a)){if(p==="__metadata__"){if(!ag(f))throw new Se("__metadata__ is not an object");for(let[m,g]of Object.entries(f)){if(typeof g!="string")throw new Se(`__metadata__.${m} is not a string`);s.set(m,g)}continue}i.push(UO(p,f))}let d=t-o,c=[...i].sort((p,f)=>p.begin-f.begin||p.end-f.end),l=new Map,u=0;for(let p of c){let f=`tensor '${p.name}'`;if(p.begin<u)throw new Se(`${f}: range overlaps a preceding tensor [${p.begin}, ${p.end}) used end=${u}`);if(p.begin>u)throw new Se(`${f}: unused range [${u}, ${p.begin}) in the data section`);if(p.end>d)throw new Se(`${f}: outside the data section [${p.begin}, ${p.end}) data section length=${d}`);let m=og[p.dtype];if((o+p.begin)%m!==0)throw new Se(`${f}: absolute offset ${o+p.begin} is not aligned to the alignment unit of ${p.dtype}, ${m} bytes`);u=p.end,l.set(p.name,{name:p.name,dtype:p.dtype,shape:p.shape,byteOffset:o+p.begin,byteLength:p.end-p.begin})}if(u!==d)throw new Se(`Unused range of ${d-u} bytes at the end of the data section`);return{dataStart:o,metadata:s,tensors:l}},sg=e=>{let{metadata:t,tensors:n}=qO(e,e.byteLength);return{buffer:e,metadata:t,tensors:n}};var j={MAP_READ:1,MAP_WRITE:2,COPY_SRC:4,COPY_DST:8,INDEX:16,VERTEX:32,UNIFORM:64,STORAGE:128,INDIRECT:256,QUERY_RESOLVE:512},ut={READ:1,WRITE:2};var Mi=class extends Error{name="ArenaError"},yo=j.STORAGE|j.COPY_DST|j.COPY_SRC,an=e=>{if(!Number.isSafeInteger(e)||e<0)throw new Mi(`Allocation size must be a safe integer >= 0: ${e}`);return Math.max(4,Math.ceil(e/4)*4)},is=class{#e;#t;#n=[];#r=0;#a=0;#s={reuseCount:0,transientBytes:0,peakTransientBytes:0};#i;constructor(t,n){this.#e=t,this.#t=n}allocRegion(t){this.#d();let n=this.#e.createBuffer({size:an(t),usage:yo});return this.#n.push(n),this.#r+=1,this.#a+=n.size,n}allocHostWritten(t,n){if(this.#d(),!(n&j.COPY_DST))throw new Mi("A buffer written with writeBuffer requires COPY_DST");let r=this.#e.createBuffer({size:an(t),usage:n});return this.#n.push(r),this.#r+=1,this.#a+=r.size,r}allocHostRead(t){this.#d();let n=this.#e.createBuffer({size:an(t),usage:j.COPY_DST|j.MAP_READ});return this.#n.push(n),this.#r+=1,this.#a+=n.size,n}allocHostUpload(t){this.#d();let n=this.#e.createBuffer({size:an(t),usage:j.MAP_WRITE|j.COPY_SRC,mappedAtCreation:!0});return this.#n.push(n),this.#r+=1,this.#a+=n.size,n}recordTransients(t){this.#s=t}get stats(){return{allocCount:this.#r,allocatedBytes:this.#a,...this.#s}}destroy(){return this.#i??=this.#o(),this.#i}async#o(){try{await this.#t()}finally{for(let t of this.#n)t.destroy();this.#n.length=0}}#d(){if(this.#i!==void 0)throw new Mi("A destroyed RunArena cannot be used (create a new one for each run)")}};var lr=class extends Error{name="GpuValidationError"},Er=class extends Error{name="GpuOutOfMemoryError"},Or=class extends Error{name="GpuInternalError"},Br=async(e,t,n)=>{e.pushErrorScope("internal"),e.pushErrorScope("validation");let r;try{r=n()}catch(d){let c=e.popErrorScope().catch(()=>null),l=e.popErrorScope().catch(()=>null);throw await Promise.all([c,l]),d}let o=e.popErrorScope(),a=e.popErrorScope(),[s,i]=await Promise.all([o,a]);if(i!==null)throw new Or(`${t}: ${i.message}`);if(s!==null)throw new lr(`${t}: ${s.message}`);return r},je=e=>{e.pushErrorScope("out-of-memory"),e.pushErrorScope("validation")},ze=async(e,t)=>{let n=e.popErrorScope(),r=e.popErrorScope(),[o,a]=await Promise.all([n,r]);if(a!==null)return new Er(`${t}: ${a.message}`);if(o!==null)return new lr(`${t}: ${o.message}`)},qe=async e=>{let t=s=>s.then(i=>i!==null,()=>!0),n=t(e.popErrorScope()),r=t(e.popErrorScope()),[o,a]=await Promise.all([n,r]);return o||a};var ig=class extends Error{name="PipelineKeyConflictError"},cg=e=>new ig(`Pipeline key "${e}" was given a different WGSL (codegen determinism is broken)`),dg=class extends Error{name="StorageRoleError"},KO=/@group\(0\)\s*@binding\((\d+)\)\s*var<storage\s*,\s*(read|read_write)\s*>/g,Kl=e=>{let t=new Set,n=new Set;for(let r of e.matchAll(KO)){let o=Number(r[1]),a=r[2]==="read_write"?n:t;if((r[2]==="read_write"?t:n).has(o))throw new dg(`WGSL binding ${o} is declared as both read and read_write`);a.add(o)}return{reads:t,writes:n}},zl=class{#e;#t=new Map;constructor(t){this.#e=t}get size(){return this.#t.size}async get(t,n){let r=this.#t.get(t);if(r!==void 0){if(r.wgsl!==n)throw cg(t);return await r.resolved}let o=Kl(n),a=(async()=>{let s,i=await Br(this.#e,`createShaderModule(${t})`,()=>{let c=this.#e.createShaderModule({label:t,code:n}),l=this.#e.createComputePipelineAsync({label:t,layout:"auto",compute:{module:c}}).then(u=>({ok:!0,pipeline:u}),u=>({ok:!1,cause:u}));return s=l,{module:c,pending:l}}).catch(async c=>{throw await s,c}),d=await i.pending;if(!d.ok){let c=d.cause;if(c instanceof Error&&"reason"in c&&(c.reason==="internal"||c.reason==="validation")){let l=await i.module.getCompilationInfo().then(p=>p.messages.map(f=>`${f.lineNum}:${f.linePos} ${f.message}`).join("; "),p=>`getCompilationInfo failed: ${String(p)}`),u=`createComputePipelineAsync(${t}): ${String(c)} ${l}`;throw c.reason==="internal"?new Or(u,{cause:c}):new lr(u,{cause:c})}throw c}return await Br(this.#e,`getBindGroupLayout(${t})`,()=>({pipeline:d.pipeline,layout:d.pipeline.getBindGroupLayout(0),roles:o}))})().catch(s=>{throw this.#t.delete(t),s});return this.#t.set(t,{wgsl:n,resolved:a}),await a}},ql=class{#e;#t=new Set;constructor(t){this.#e=t}get usedCount(){return this.#t.size}get deviceCount(){return this.#e.size}async get(t,n){let r=await this.#e.get(t,n);return this.#t.add(t),r}};var ur=class extends Error{name="GpuDeviceLostError"},Di=e=>{if(e===void 0)return"";let t=e.message.trim();return` \u2014 reason: ${e.reason}${t===""?"":` / ${t}`}`},kt=class extends Error{name="ResidentTensorError"},Ge=class extends Error{name="BatchScopeError"},Fi="timestamp-query",An="shader-f16",B=Symbol("karume.runtimeInternal"),Te=(e,t)=>{if(e.destroyRequested||e.lost!==void 0)throw new ur(`${t}: device was lost (re-acquire the device and rebuild)`+Di(e.lost))},Li=class{[B];device;adapterInfo;features;wgslLanguageFeatures;subgroupLanesLinear;limits;#e;#t=!1;#n=!1;#r=new Set;#a=Promise.resolve();#s;#i=0;#o;#d=new Set;constructor(t,n,r,o,a,s,i=!1){this.device=t,this.subgroupLanesLinear=i,this.adapterInfo=n,this.limits=r,this.features=new Set(t.features),this.wgslLanguageFeatures=o,this[B]={raceDeviceLost:(d,c)=>this.#c(d,c),withScopeLock:d=>this.#l(d),attentionI8a8Dot:d=>{if(this.#s!==void 0)return this.#s;let c=d();return this.#s=c,c.catch(l=>{l instanceof Er&&this.#s===c&&(this.#s=void 0)}),c},pipelines:()=>(this.#o??=new zl(this.device),this.#o),warnOnce:(d,c)=>{this.#d.has(d)||(this.#d.add(d),console.warn(c))},geometryProfile:s,timingSuspended:()=>this.#t,openBatchSection:()=>{if(this.#t)throw new Error("A batch section is already open on this device (broken scope-lock discipline)");return this.#t=!0,()=>{this.#t=!1}}},a!==void 0&&this.onLost(d=>{this.#n||a(d)}),t.lost.then(d=>{this.#e=d;let c=[...this.#r];this.#r.clear();for(let l of c)try{l(d)}catch(u){queueMicrotask(()=>{throw u})}})}get lost(){return this.#e}get destroyRequested(){return this.#n}get gpuTimingEnabled(){return this.features.has(Fi)}get shaderF16Enabled(){return this.features.has(An)}get pendingLostListeners(){return this.#r.size}onLost(t){let n=this.#e;return n!==void 0?(t(n),()=>{}):(this.#r.add(t),()=>{this.#r.delete(t)})}async#c(t,n){let r=()=>{},o=new Promise((a,s)=>{r=this.onLost(i=>{s(new ur(`The device was lost during ${n} (rebuild required)${Di(i)}`))})});try{return await Promise.race([t,o])}finally{r()}}#l(t){let n=this.#a.then(t);return this.#a=n.then(()=>{},()=>{}),n}async createResident(t,n="resident"){if(Te(this,`resident '${n}' allocation`),!Number.isInteger(t)||t<=0||t%4!==0)throw new kt(`resident '${n}': byteLength must be a positive integer multiple of 4: ${t}`);je(this.device);let r;try{r=this.device.createBuffer({label:n,size:t,usage:yo})}catch(a){throw await qe(this.device),a}let o=await ze(this.device,`resident '${n}' allocation`);if(o!==void 0)throw r.destroy(),o;try{Te(this,`resident '${n}' allocation`)}catch(a){throw r.destroy(),a}return this.#i+=1,new Cr(this,this.#i,r,t,n)}async beginBatch(){Te(this,"batch start");let t=new Vl(this);return await t[B].entered,t}destroy(){this.#n=!0,this.device.destroy()}},Cr=class{byteLength;label;[B];#e;#t;#n=!1;#r=0;#a=0;#s=0;constructor(t,n,r,o,a){this.#e=t,this.#t=r,this.byteLength=o,this.label=a,this[B]={buffer:r,id:n,owner:t,retainBaked:()=>{this.#i("baking"),this.#r+=1},releaseBaked:()=>{if(this.#r===0)throw new kt(`resident '${this.label}': too many releases of baked references (the runtime's internal bookkeeping is broken)`);this.#r-=1},retainBound:()=>{this.#i("binding"),this.#a+=1},releaseBound:()=>{if(this.#a===0)throw new kt(`resident '${this.label}': too many releases of binding reservations (the runtime's internal bookkeeping is broken)`);this.#a-=1},retainUse:()=>{this.#i("use"),this.#s+=1},releaseUse:()=>{if(this.#s===0)throw new kt(`resident '${this.label}': too many releases of use reservations (the runtime's internal bookkeeping is broken)`);this.#s-=1}}}get disposed(){return this.#n}get bakedReferences(){return this.#r}get boundReferences(){return this.#a}get useReferences(){return this.#s}write(t){if(this.#i("write"),Te(this.#e,`resident '${this.label}' write`),t.byteLength!==this.byteLength)throw new kt(`resident '${this.label}': write byte count ${t.byteLength} does not match the allocation ${this.byteLength}`);this.#e.device.queue.writeBuffer(this.#t,0,t)}clear(){if(this.#i("clear"),Te(this.#e,`resident '${this.label}' clear`),this.#s>0)throw new kt(`resident '${this.label}': in use by an issued run / enqueue (an input or a copy destination) or a pending finishAndRead (${this.#s} uses), so it cannot be cleared. Await the settlement of that run / enqueue / batch before clearing it`);let t=this.#e.device,n=t.createCommandEncoder();n.clearBuffer(this.#t,0,this.byteLength),t.queue.submit([n.finish()])}async read(){this.#i("read");let t=this.#e.device,n=`resident '${this.label}' readback`;Te(this.#e,n),je(t);let r=!1,o;try{o=t.createBuffer({size:this.byteLength,usage:j.COPY_DST|j.MAP_READ});let a=t.createCommandEncoder();a.copyBufferToBuffer(this.#t,0,o,0,this.byteLength),t.queue.submit([a.finish()]);let s=ze(t,n);r=!0;let i=await s;if(i!==void 0)throw i;await this.#e[B].raceDeviceLost(o.mapAsync(ut.READ),n);let d=o.getMappedRange().slice(0);return o.unmap(),d}finally{r||await qe(t),o?.destroy()}}dispose(){if(!this.#n){if(this.#r>0)throw new kt(`resident '${this.label}': referenced by baked bind groups (${this.#r} references), so it cannot be disposed. Dispose the Session that references it, or switch the backing with a run / enqueue of another signature`);if(this.#a>0)throw new kt(`resident '${this.label}': bound as an input by an in-progress run (${this.#a} bindings), so it cannot be disposed. Await the completion of that run before disposing it`);if(this.#s>0)throw new kt(`resident '${this.label}': in use as an input or a copy destination by an issued run / enqueue (${this.#s} uses), so it cannot be disposed. Await the settlement of that run / enqueue before disposing it`);this.#n=!0,this.#t.destroy()}}[Symbol.dispose](){this.dispose()}#i(t){if(this.#n)throw new kt(`resident '${this.label}': a disposed resident tensor cannot be used (${t})`)}},Vl=class{[B];#e;#t=new Set;#n=[];#r;#a;#s=Promise.withResolvers();#i=0;#o;#d=[];#c=!1;#l=!1;#p=!1;#g;#u;constructor(t){this.#e=t;let n=Promise.withResolvers(),r=Promise.withResolvers();this.#a=n.resolve,this.#r=t[B].withScopeLock(async()=>{let o=t[B].openBatchSection();try{try{Te(t,"batch start"),je(t.device)}catch(l){throw r.reject(l),l}r.resolve(),await n.promise,await this.#s.promise;let a=t.device,s,i=!1,d=!1,c=async()=>{let l=ze(a,this.#m()===0?"batch encoding":"batch encoding and readback");i=!0;let u=await l;if(u!==void 0)throw u};try{for(let l of this.#t)l.submitPending();if(this.#c=!0,this.#m()>0)s=await this.#b(this.#o??[],this.#d,c,()=>{d=!0});else{for(let l of this.#d)l.result=[];await t[B].raceDeviceLost(a.queue.onSubmittedWorkDone(),"batch completion"),d=!0}}catch(l){throw i||await qe(a),l}finally{for(let l of this.#t)d?l.closeMeasurementWindowAfterFence():l.discardMeasurementWindow()}return i||(await c(),Te(t,"batch completion")),s}finally{o()}}),this.#r.catch(()=>{}),this[B]={entered:r.promise,join:o=>{this.#t.add(o)},onSettled:o=>{if(this.#l)throw new Ge("batch finalizer must be registered at admission");this.#n.push(o)},readAtFinish:o=>{this.#h(o);let{promise:a,resolve:s,reject:i}=Promise.withResolvers();return a.catch(()=>{}),this.#d.push({sources:o,resolve:s,reject:i}),a},assertReadAtFinish:o=>this.#h(o),enter:o=>{if(o!==this.#e)throw new Ge("Cannot enqueue into a batch opened on another GpuContext");if(this.#l)throw new Ge("Cannot enqueue into a batch after finish()");if(this.#p)throw new Ge("Cannot enqueue into a batch in the middle of settle() (a submit mixed in before the window closes puts dispatches the fence did not wait for into the observed time, and the estimate comes out too small = the chunks swell into the TDR range)");this.#i+=1},leave:o=>{if(this.#i===0)throw new Ge("Too many returns of batch in-flight leases (internal bookkeeping is broken)");this.#g??=o,this.#i-=1,this.#i===0&&this.#l&&this.#s.resolve()}}}get finished(){return this.#l}async settle(){if(this.#l)throw new Ge("Cannot settle() a batch after finish()");if(this.#p)throw new Ge("settle() calls cannot overlap");if(this.#i>0)throw new Ge(`Cannot settle() a batch with ${this.#i} in-flight enqueues (await the enqueues before calling it)`);this.#p=!0;try{for(let t of this.#t)t.submitPending();await this.#e[B].raceDeviceLost(this.#e.device.queue.onSubmittedWorkDone(),"batch intermediate settlement");for(let t of this.#t)t.closeMeasurementWindowAfterFence()}finally{this.#p=!1}}finish(){return this.#p?Promise.reject(new Ge("Cannot finish() a batch in the middle of settle() (await settle() before closing it)")):(this.#u===void 0&&(this.#l=!0,this.#i===0&&this.#s.resolve(),this.#a(),this.#u=this.#w(),this.#u.catch(()=>{})),this.#u)}finishAndRead(t){let n=[];try{this.#f(),Te(this.#e,"batch readback");let r=Object.entries(t);this.#f();let o=0;for(let[a,s]of r){if(!(s instanceof Cr)||s[B].owner!==this.#e)throw new Ge(`finishAndRead '${a}': requires a ResidentTensor of the same GpuContext`);s[B].retainUse(),n.push(s),o+=s.byteLength}this.#y(o+this.#m(),"finishAndRead"),this.#o=r}catch(r){for(let o of n)o[B].releaseUse();return Promise.reject(r)}return this.finish().then(async()=>await this.#r??{})}#f(){if(this.#l||this.#p)throw new Ge("finishAndRead can be specified only once, on a batch that is neither finished nor settling")}#h(t){if(this.#c)throw new Ge("Cannot register graph outputs on a batch whose settlement readback has started");let n=t.reduce((r,o)=>r+o.size,0);this.#y(this.#m()+n,"graph output readback")}#m(){let t=(this.#o??[]).reduce((n,[,r])=>n+r.byteLength,0);return this.#d.reduce((n,r)=>r.sources.reduce((o,a)=>o+a.size,n),t)}#y(t,n){if(!Number.isSafeInteger(t)||t>this.#e.limits.maxBufferSize)throw new Ge(`${n}: total ${t} bytes exceeds maxBufferSize ${this.#e.limits.maxBufferSize}`)}async#b(t,n,r,o){let a=this.#e.device,s=[...t.map(([,d])=>({buffer:d[B].buffer,offset:0,size:d.byteLength})),...n.flatMap(d=>d.sources)],i=a.createBuffer({label:"batch-readback",size:s.reduce((d,c)=>d+c.size,0),usage:j.COPY_DST|j.MAP_READ});try{let d=a.createCommandEncoder(),c=0;for(let f of s)d.copyBufferToBuffer(f.buffer,f.offset,i,c,f.size),c+=f.size;a.queue.submit([d.finish()]),await r(),await this.#e[B].raceDeviceLost(i.mapAsync(ut.READ),"batch readback"),o();let l=i.getMappedRange();c=0;let u=f=>{let m=l.slice(c,c+f);return c+=f,m},p=Object.fromEntries(t.map(([f,m])=>[f,u(m.byteLength)]));for(let f of n)f.result=f.sources.map(m=>u(m.size));return p}finally{i.destroy()}}[Symbol.asyncDispose](){return this.finish()}async#w(){let t,n="host";try{try{await this.#r}catch(a){this.#g!==void 0&&a instanceof Error&&a.cause===void 0&&(a.cause=this.#g.cause),t={cause:a},n="gpu"}if(t??=this.#g,t===void 0)try{for(let a of this.#n)a.complete()}catch(a){t={cause:a}}let r=()=>{if(t!==void 0)for(let a of this.#n)try{a.fail(t.cause,n)}catch{}};t!==void 0&&r();let o=t!==void 0;for(let a of this.#n)try{a.release()}catch(s){t??={cause:s}}if(!o&&t!==void 0&&r(),t!==void 0)throw t.cause}finally{this.#n.length=0;for(let[,r]of this.#o??[])r[B].releaseUse();this.#o=void 0;for(let r of this.#d)t===void 0&&r.result!==void 0?r.resolve(r.result):r.reject(t?.cause??new Ge("The batch settled without reading back the graph outputs"));this.#d.length=0}}};var $=class extends Error{name="CodegenError"},ds=class extends Error{name="DispatchLimitError"};var E=(e,t)=>{for(let[n,r]of Object.entries(t))if(!Number.isInteger(r)||r<0||r>4294967295)throw new $(`${e}: ${n} must be a non-negative u32 integer (${r})`)},Re=(e,t,n)=>{E(e,t);for(let[r,o]of Object.entries(t))if(o+n>2**32)throw new $(`${e}: ${r} ${o} + in-row step ${n} exceeds 2^32 (the u32 loop index wraps around on the final addition and the loop never ends)`)};var Bt=64,le=16,z=4,Ze=le/z,Y=e=>e.regM*e.wgY,Q=e=>e.regN*e.wgX,sn=e=>e.wgX*e.wgY,bo=e=>e.regN/z,Ke=e=>Q(e)/z,Tr=e=>sn(e)/Ze,wo=e=>Y(e)/Tr(e),jn=e=>Q(e)/Tr(e),pa=e=>sn(e)/Ke(e),Ct=e=>le/pa(e),cs=(e,t)=>{let{regM:n,regN:r,wgX:o,wgY:a}=e;for(let[f,m]of[["regM",n],["regN",r],["wgX",o],["wgY",a]])if(!Number.isSafeInteger(m)||m<1)throw new $(`${t}: geometry ${f} must be a positive integer (${m})`);if(r%z!==0)throw new $(`${t}: regN must be a multiple of ${z} (acc is bundled as vec4, ${r})`);let s=sn(e);for(let[f,m]of[["K quad",Ze],["column quad",Ke(e)]])if(s%m!==0)throw new $(`${t}: thread count ${s} is not divisible by the ${f} count ${m} (the fill assignment cannot be built)`);let i=Y(e),d=Q(e),c=Tr(e);if(i%c!==0||d%c!==0)throw new $(`${t}: tile edges ${i}x${d} are not divisible by the row fill stride ${c}`);let l=pa(e);if(le%l!==0)throw new $(`${t}: K tile ${le} is not divisible by the quad fill stride ${l}`);let u=e.form;if(u!==void 0&&u!=="tb-un"&&u!=="tas-tb-un")throw new $(`${t}: geometry form must be "tb-un", "tas-tb-un" or absent (${JSON.stringify(u)})`);let p=e.decode;if(p!==void 0&&p!=="counter")throw new $(`${t}: geometry decode must be "counter" or absent (${JSON.stringify(p)})`)},VO=e=>`r${e.regM}x${e.regN}w${e.wgX}`,Ui=e=>`reg${Y(e)}x${Q(e)}${VO(e)}`,pr=e=>`register tile ${Y(e)}x${Q(e)} / ${e.regM}x${e.regN} per thread / wg ${e.wgX}x${e.wgY}`,ko=()=>({regM:8,regN:8,wgX:16,wgY:16}),HO={regM:1,regN:4,wgX:4,wgY:16},YO={regM:4,regN:4,wgX:8,wgY:16},Wi=[{maxRows:64,geometry:HO},{maxRows:512,geometry:YO},{maxRows:Number.POSITIVE_INFINITY,geometry:ko()}],zn=e=>(E("Geometry selection",{"row count M":e}),(Wi.find(n=>e<=n.maxRows)??Wi[Wi.length-1]).geometry),$o=(e,t=()=>"vec4<f32>(0.0)")=>Array.from({length:e.regM},(n,r)=>Array.from({length:bo(e)},(o,a)=>`  var acc${r}_${a} = ${t(r)};`).join(`
`)).join(`
`);var $t=e=>Math.ceil(e/16)*16;var vo=e=>{if(!Number.isFinite(e))throw new $(`f32Literal: a non-finite value cannot be a WGSL literal (${e})`);let t=String(e);return/[.eE]/.test(t)?t:`${t}.0`},ls=`fn sigmoid_stable(x: f32) -> f32 {
  let t = exp(-abs(x));
  return select(1.0 / (1.0 + t), t / (1.0 + t), x < 0.0);
}`,Ie=`fn is_nan_bits(x: f32) -> bool {
  return (bitcast<u32>(x) & 0x7fffffffu) > 0x7f800000u;
}`,Tt=`fn nan_max(a: f32, b: f32) -> f32 {
  return select(select(max(a, b), b, is_nan_bits(b)), a, is_nan_bits(a));
}`,m2=`fn nan_min(a: f32, b: f32) -> f32 {
  return select(select(min(a, b), b, is_nan_bits(b)), a, is_nan_bits(a));
}`,ji=(e,t)=>`select(${t}, ${e}, is_nan_bits(${e}))`,Hl=9.5,Yl=`fn tanh_stable(x: f32) -> f32 {
  let lo = select(x, ${vo(-Hl)}, x < ${vo(-Hl)});
  let t = select(lo, ${vo(Hl)}, x > ${vo(Hl)});
  return ${ji("x","tanh(t)")};
}`,g2=`fn exp_accurate(x: f32) -> f32 {
  if (x < -87.0) { return 0.0; }
  let n = round(x * 1.4426950408889634);
  let r = (x - n * 0.693145751953125) - n * 1.428606820309417e-6;
  let p = 1.0 + r * (1.0 + r * (0.5 + r * (0.16666667 + r * (0.041666668 + r * (0.008333334 + r * (0.0013888889 + r * 0.0001984127))))));
  return ldexp(p, i32(n));
}`,us=`fn f32_rank_key(bits: u32) -> u32 {
  let magnitude = bits & 0x7fffffffu;
  let zeroed = select(bits, 0u, magnitude == 0u);
  let ordered = select(zeroed ^ 0x80000000u, ~zeroed, (zeroed & 0x80000000u) != 0u);
  return select(ordered, 0xffffffffu, magnitude > 0x7f800000u);
}

fn rank_key_beats(kb: u32, ib: u32, ka: u32, ia: u32) -> bool {
  return kb > ka || (kb == ka && ib < ia);
}`;var X=(e,t,n)=>{let r=Math.min(n,Math.ceil(e/t)),o=r*t;if(e+o>2**32)throw new ds(`grid-stride: element count ${e} + stride ${o} exceeds 2^32 (the u32 loop index wraps around on the final addition and the loop never ends)`);return r},D=(e,t,n,r)=>{let o=Math.ceil(e/t);if(o>n)throw new ds(`${r}: required workgroup count ${o} exceeds the device limit ${n} (${e} / tile ${t})`);return o};var Rn=(e,t)=>e==="f16"&&!t?"f16":"f32",lg=e=>e==="f16"?2:4,Pn=e=>e==="f16"?":kv16":"",So=e=>e==="f16"?", KV in f16 storage (unpack2x16float)":"",Kt=e=>e==="f16"?"u32":"f32",qn=(e,t)=>t==="f16"?`

// Decode of f16 storage: element i = unpack2x16float(${e}[i / 2])[i % 2] (unpack is exact)
fn ${e}_at(i: u32) -> f32 {
  let pair = unpack2x16float(${e}[i >> 1u]);
  return select(pair.x, pair.y, (i & 1u) == 1u);
}`:"",h2=()=>`// x >> shift, to nearest with ties to even (shift >= 1)
fn round_shift(x: u32, shift: u32) -> u32 {
  let kept = x >> shift;
  let rest = x & ((1u << shift) - 1u);
  let half = 1u << (shift - 1u);
  return kept + u32(rest > half || (rest == half && (kept & 1u) == 1u));
}

// **The only rounding point** of the slot: f32 bits to f16 bits
fn f16_bits(f: u32) -> u32 {
  let sign = (f >> 16u) & 0x8000u;
  let magnitude = f & 0x7fffffffu;
  if (magnitude > 0x7f800000u) {
    return sign | 0x7e00u; // NaN stays a quiet NaN
  }
  if (magnitude >= 0x47800000u) {
    return sign | 0x7c00u; // from 2^16 up, infinity
  }
  if (magnitude >= 0x38800000u) {
    return sign | round_shift(magnitude - 0x38000000u, 13u); // normal: the exponent rebased from 127 to 15
  }
  if (magnitude < 0x33000000u) {
    return sign; // below 2^-25 (f32 subnormals included) rounds to zero
  }
  // Subnormal in f16: the f32 significand in units of 2^-24
  return sign | round_shift((magnitude & 0x7fffffu) | 0x800000u, 126u - (magnitude >> 23u));
}`,xo=(e,t,n)=>n==="f16"?`${e}_at(${t})`:`${e}[${t}]`,En=(e,t,n)=>{if(n==="f16"&&t)throw new $(`${e}: f16 KV storage is for full slots only (this slot is sliding)`)},ug=(e,t,n)=>n==="f16"&&t%2!==0?`${e}: f16 KV storage needs an even depth (D = ${t})`:void 0,Ql=(e,t,n)=>{let r=ug(e,t,n);if(r!==void 0)throw new $(r)};var J=16,ps=4,Ir=256,fr=2,pg=4286578688,Gt=(e,t)=>`${e?":sliding":""}${t?":gqa":""}`,On=e=>e>0,y2=(e,t,n="f32")=>`attention_state_qk:v1:f32:wg${J}x${ps}${Gt(e,t)}${Pn(n)}`,It=16,b2=(e,t,n="f32")=>`attention_state_qk:v1:f32:wg${J}x${It}:par${Gt(e,t)}${Pn(n)}`,w2=e=>e<=8,fg=8,QO=[{kvRepeat:8,depth:512,chunkRows:1},{kvRepeat:8,depth:512,chunkRows:4},{kvRepeat:8,depth:512,chunkRows:8},{kvRepeat:8,depth:128,chunkRows:1}],k2=(e,t,n,r)=>!e&&QO.some(o=>o.kvRepeat===t&&o.depth===n&&o.chunkRows===r)?t:1,mg=(e,t)=>{if(!Number.isInteger(e)||e<2||e>It)throw new $(`${t}: the folded \u2460' needs 2 to ${It} heads per workgroup (${e})`)},$2=(e,t,n)=>{if(mg(e,n),!Number.isInteger(t)||t%e!==0)throw new $(`${n}: the folded \u2460' needs F to divide kv_repeat (F = ${e}, kv_repeat = ${t})`)},v2=(e,t="f32")=>`attention_state_qk:v1:f32:wg${fg}x${It}:par:fold${e}${Gt(!1,!0)}${Pn(t)}`,S2=(e,t,n,r="f32",o=!1)=>`attention_state_qk:v1:f32:${Ui(zn(n))}${Gt(e,t)}${Pn(r)}${o?":bidir":""}`,x2=e=>e>=16,_2=e=>`attention_state_stats:v2:f32:wg${Ir}${Gt(e,!1)}`,A2=(e,t,n="f32")=>`attention_state_pv:v1:f32:wg${J}x${ps}${Gt(e,t)}${Pn(n)}`,Nt=16,R2=(e,t,n="f32")=>`attention_state_pv:v2:f32:wg${J}x${Nt}:par${Gt(e,t)}${Pn(n)}`,P2=(e,t,n,r="f32")=>`attention_state_pv:v1:f32:${Ui(zn(n))}${Gt(e,t)}${Pn(r)}`,E2=e=>e>=16,Gr=`struct Params {
  rows_block: u32,
  row_offset: u32,
  chunk_rows: u32,
  depth: u32,
  kv_repeat: u32,
  window: u32,
  capacity: u32,
  col_cap: u32,
  neg_inf: u32,
  scale: f32,
}`,Mt=`struct Lengths {
  past: u32,
  query: u32,
}`,O2=`struct Lengths {
  past: u32,
  query: u32,
  block_lo: u32,
  block_hi: u32,
}`,fa="params",dn=(e,t=fa)=>`fn slot_row(col: u32) -> u32 {
  return ${e?`col % ${t}.capacity`:"col"};
}`,mr=(e,t=fa)=>`fn column_base(past: u32) -> u32 {
  return ${e?`past - min(past, ${t}.window - 1u)`:"0u"};
}

fn live_columns(past: u32, query: u32) -> u32 {
  return ${e?`min(past, ${t}.window - 1u)`:"past"} + query;
}`,Xl=(e,t=fa)=>`fn in_window(col: u32, limit: u32) -> bool {
  return col <= limit${e?` && (limit - col) < ${t}.window`:""};
}`,XO=e=>`fn in_window(col: u32, limit: u32) -> bool {
  return (col <= limit && (limit - col) < ${e}.window) ||
    (limit >= lengths.block_lo && limit < lengths.block_hi &&
     col >= lengths.block_lo && col < lengths.block_hi);
}`,Bn=(e=fa,t="rows_block")=>`fn effective_rows(query: u32) -> u32 {
  if (query <= ${e}.row_offset) {
    return 0u;
  }
  return min(${e}.${t}, query - ${e}.row_offset);
}`,B2=(e,t="f32")=>`${xo(e,"k_base + d",t)} * params.scale`,C2=(e,t,n)=>`${e} = ${e} + (q[${t} + d] * params.scale) * ${n};`,zi=(e,t,n,r="f32")=>`fn ${e}(q_base: u32, k_base: u32${n===void 0?"":", lane: u32"}) -> f32 {
  var acc = 0.0;
  for (var d = ${n===void 0?"0u":"lane"}; d < params.depth; d = d + ${n===void 0?"1u":`${n}u`}) {
    ${C2("acc","q_base",`(${B2(t,r)})`)}
  }
  return acc;
}`,gr=(e,t=fa)=>e?`z / ${t}.kv_repeat`:"z",Nr="dims",T2=(e,t=!1)=>`${dn(e,Nr)}

${mr(e,Nr)}

${t?XO(Nr):Xl(e,Nr)}

${Bn(Nr,"m")}`,I2=e=>`${dn(e,Nr)}

${mr(e,Nr)}

${Bn(Nr,"m")}`,gg=e=>gr(e,Nr),N2=`  row_offset: u32,
  chunk_rows: u32,
  kv_repeat: u32,
  window: u32,
  capacity: u32,
  neg_inf: u32,
  scale: f32,
`,G2=`  row_offset: u32,
  chunk_rows: u32,
  kv_repeat: u32,
  window: u32,
  capacity: u32,
`,M2=(e,t,n="f32")=>(En("attention_state_qk",e,n),`// karume attention_state_qk (states-form S materialisation, f32${e?", sliding window":""}${t?", GQA":""}${So(n)})
${Gr}
${Mt}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> q: array<f32>;
@group(0) @binding(2) var<storage, read> ins_k: array<f32>;
@group(0) @binding(3) var<storage, read> slot_k: array<${Kt(n)}>;
@group(0) @binding(4) var<storage, read_write> s: array<f32>;
@group(0) @binding(5) var<uniform> lengths: Lengths;

${dn(e)}

${mr(e)}

${Xl(e)}

${Bn()}${qn("slot_k",n)}

${zi("score_slot","slot_k",void 0,n)}

${zi("score_ins","ins_k")}

@compute @workgroup_size(${J}, ${ps})
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let past = lengths.past;
  let live = live_columns(past, lengths.query);
  let local_row = gid.y;
  let cl = gid.x;
  // Empty run of the edge tile. Leaving the leftovers right of live ([live, col_cap)) in place is
  // correct and pairs with the readers (\u2461\u2462) cutting at live. Rows go **up to the valid rows** (no
  // one reads the S of pad rows \u2014 \u2462 writes 0 and returns), so the work is proportional to Q
  if (local_row >= effective_rows(lengths.query) || cl >= live) {
    return;
  }
  let z = gid.z;
  let col = column_base(past) + cl;
  let row = params.row_offset + local_row;
  let q_base = (z * params.chunk_rows + row) * params.depth;
  let kv_plane = ${gr(t)};
  // -inf outside the predicate. The live range is **always written, even outside the predicate**
  // (otherwise \u2461 consumes the previous leftovers)
  var value = bitcast<f32>(params.neg_inf);
  if (in_window(col, past + row)) {
    if (col < past) {
      // past (col < P) comes from the slot. The physical row is slot_row (same formula for reads
      // and writes)
      value = score_slot(q_base, (kv_plane * params.capacity + slot_row(col)) * params.depth);
    } else {
      // current (col \u2265 P) comes from row col \u2212 P of this step's ins
      value = score_ins(q_base, (kv_plane * params.chunk_rows + (col - past)) * params.depth);
    }
  }
  s[(z * params.rows_block + local_row) * params.col_cap + cl] = value;
}
`),L2=(e,t,n="f32")=>(En("attention_state_qk (parallel)",e,n),`// karume attention_state_qk (states-form S materialisation, f32, D-parallel reduction${e?", sliding window":""}${t?", GQA":""}${So(n)})
${Gr}
${Mt}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> q: array<f32>;
@group(0) @binding(2) var<storage, read> ins_k: array<f32>;
@group(0) @binding(3) var<storage, read> slot_k: array<${Kt(n)}>;
@group(0) @binding(4) var<storage, read_write> s: array<f32>;
@group(0) @binding(5) var<uniform> lengths: Lengths;

${dn(e)}

${mr(e)}

${Xl(e)}

${Bn()}${qn("slot_k",n)}

${zi("score_slot","slot_k",It,n)}

${zi("score_ins","ins_k",It)}

var<workgroup> scratch: array<f32, ${J*It}>;

@compute @workgroup_size(${J}, ${It})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>,
) {
  let local_row = wid.y;
  // No one reads the S of pad rows (\u2462 writes 0 and returns), so return without writing a word. The
  // local row is workgroup-uniform, so returning before the barrier is allowed
  if (local_row >= effective_rows(lengths.query)) {
    return;
  }
  let past = lengths.past;
  let live = live_columns(past, lengths.query);
  let cl = wid.x * ${J}u + lid.x;
  let lane = lid.y;
  let z = wid.z;
  let col = column_base(past) + cl;
  let row = params.row_offset + local_row;
  let q_base = (z * params.chunk_rows + row) * params.depth;
  let kv_plane = ${gr(t)};
  // Edge-tile columns (cl \u2265 live) and columns outside the predicate do not run the dot product.
  // **No return** \u2014 this branch is not workgroup-uniform, and the barrier below can sit only inside
  // uniform control flow (contributes 0.0)
  let inside = cl < live && in_window(col, past + row);
  var acc = 0.0;
  if (inside) {
    if (col < past) {
      // past (col < P) comes from the slot. The physical row is slot_row (same formula for reads
      // and writes)
      acc = score_slot(q_base, (kv_plane * params.capacity + slot_row(col)) * params.depth, lane);
    } else {
      // current (col \u2265 P) comes from row col \u2212 P of this step's ins
      acc = score_ins(q_base, (kv_plane * params.chunk_rows + (col - past)) * params.depth, lane);
    }
  }
  scratch[lane * ${J}u + lid.x] = acc;
  workgroupBarrier();
  // Fixed-order tree reduction (stride 8 \u2192 4 \u2192 2 \u2192 1) \u2014 the basis of determinism
  var stride = ${It/2}u;
  while (stride > 0u) {
    if (lane < stride) {
      let mine = lane * ${J}u + lid.x;
      scratch[mine] = scratch[mine] + scratch[(lane + stride) * ${J}u + lid.x];
    }
    workgroupBarrier();
    stride = stride / 2u;
  }
  // -inf outside the predicate. The live range is **always written, even outside the predicate**
  // (otherwise \u2461 consumes the previous leftovers)
  if (lane == 0u && cl < live) {
    var value = bitcast<f32>(params.neg_inf);
    if (inside) {
      value = scratch[lid.x];
    }
    s[(z * params.rows_block + local_row) * params.col_cap + cl] = value;
  }
}
`),D2=(e,t="f32")=>{mg(e,"attention_state_qk (folded)");let n=fg,r=It,o=s=>Array.from({length:e},(i,d)=>s(d)).join(`
`),a=(s,i)=>`      for (var d = lane; d < params.depth; d = d + ${r}u) {
        let kd = ${B2(s,i)};
${o(d=>`        ${C2(`acc${d}`,`q_base${d}`,"kd")}`)}
      }`;return`// karume attention_state_qk (states-form S materialisation, f32, D-parallel reduction, ${e} query heads per workgroup, GQA${So(t)})
${Gr}
${Mt}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> q: array<f32>;
@group(0) @binding(2) var<storage, read> ins_k: array<f32>;
@group(0) @binding(3) var<storage, read> slot_k: array<${Kt(t)}>;
@group(0) @binding(4) var<storage, read_write> s: array<f32>;
@group(0) @binding(5) var<uniform> lengths: Lengths;

${dn(!1)}

${mr(!1)}

${Xl(!1)}

${Bn()}${qn("slot_k",t)}

// The partial sum of head f, lane l, column x lives at (f * D_LANES + l) * FOLD_TILE_X + x
var<workgroup> scratch: array<f32, ${e*r*n}>;

@compute @workgroup_size(${n}, ${r})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>,
) {
  let local_row = wid.y;
  // No one reads the S of pad rows (\u2462 writes 0 and returns), so return without writing a word. The
  // local row is workgroup-uniform, so returning before the barrier is allowed
  if (local_row >= effective_rows(lengths.query)) {
    return;
  }
  let past = lengths.past;
  let live = live_columns(past, lengths.query);
  let cl = wid.x * ${n}u + lid.x;
  let lane = lid.y;
  // The heads z .. z + ${e-1} of this workgroup (z = the group's first head). ${e} divides
  // kv_repeat (checked by the host), so the kv plane of z is the kv plane of every one of them
  let z = wid.z * ${e}u;
  let col = column_base(past) + cl;
  let row = params.row_offset + local_row;
${o(s=>`  let q_base${s} = ((z + ${s}u) * params.chunk_rows + row) * params.depth;`)}
  let kv_plane = ${gr(!0)};
  // Edge-tile columns (cl \u2265 live) and columns outside the predicate do not run the dot product.
  // **No return** \u2014 this branch is not workgroup-uniform, and the barrier below can sit only inside
  // uniform control flow (contributes 0.0)
  let inside = cl < live && in_window(col, past + row);
${o(s=>`  var acc${s} = 0.0;`)}
  if (inside) {
    // Each K element is loaded once and multiplied into the ${e} heads. Per head the terms and
    // their order are \u2460''s (d ascending from lane, step D_LANES \u2014 the same one-term expression)
    if (col < past) {
      // past (col < P) comes from the slot. The physical row is slot_row (same formula for reads
      // and writes)
      let k_base = (kv_plane * params.capacity + slot_row(col)) * params.depth;
${a("slot_k",t)}
    } else {
      // current (col \u2265 P) comes from row col \u2212 P of this step's ins
      let k_base = (kv_plane * params.chunk_rows + (col - past)) * params.depth;
${a("ins_k","f32")}
    }
  }
${o(s=>`  scratch[(${s*r}u + lane) * ${n}u + lid.x] = acc${s};`)}
  workgroupBarrier();
  // Fixed-order tree reduction per head (stride 8 \u2192 4 \u2192 2 \u2192 1) \u2014 the same tree as \u2460'
  var stride = ${r/2}u;
  while (stride > 0u) {
    if (lane < stride) {
${o(s=>`      let mine${s} = (${s*r}u + lane) * ${n}u + lid.x;
      scratch[mine${s}] = scratch[mine${s}] + scratch[mine${s} + stride * ${n}u];`)}
    }
    workgroupBarrier();
    stride = stride / 2u;
  }
  // -inf outside the predicate. The live range is **always written, even outside the predicate**
  // (otherwise \u2461 consumes the previous leftovers). Lane f writes head f's word, the root of head f's
  // tree (its lane-0 slot)
  if (lane < ${e}u && cl < live) {
    var value = bitcast<f32>(params.neg_inf);
    if (inside) {
      value = scratch[lane * ${r*n}u + lid.x];
    }
    s[((z + lane) * params.rows_block + local_row) * params.col_cap + cl] = value;
  }
}
`},F2=(e,t)=>`// karume attention_state_stats (states-form row statistics m = amax(S) and inv = 1/\u03A3exp(S - m), f32${t.headerNote}${e?", sliding window":""})
struct Params {
  batch_heads: u32,
  rows_block: u32,
  row_offset: u32,
  col_cap: u32,
  window: u32,
  neg_inf: u32,
}
${Mt}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> s: array<f32>;
@group(0) @binding(2) var<storage, read_write> stats: array<f32>;
@group(0) @binding(3) var<uniform> lengths: Lengths;

${t.live}

${Bn()}

${Ie}

${Tt}

var<workgroup> scratch: array<f32, ${Ir}>;

@compute @workgroup_size(${Ir})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid3: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let lid = lid3.x;
  let neg_inf = bitcast<f32>(params.neg_inf);
  let live = live_columns(lengths.past, lengths.query);
${t.rowsNote}  let rows = effective_rows(lengths.query);
  let total = params.batch_heads * rows;
  var index = wid.x;
  while (index < total) {
    let row = (index / rows) * params.rows_block + index % rows;
    let base = row * params.col_cap;

    // \u2460 Row maximum. The identity is **-inf** (a finite sentinel is MUST NOT \u2014 ADR 0067 decision 6)
    var hi = neg_inf;
    var i = lid;
    while (i < live) {
      hi = nan_max(hi, s[base + i]);
      i = i + ${Ir}u;
    }
    scratch[lid] = hi;
    workgroupBarrier();
    var stride = ${Ir/2}u;
    while (stride > 0u) {
      if (lid < stride) {
        scratch[lid] = nan_max(scratch[lid], scratch[lid + stride]);
      }
      workgroupBarrier();
      stride = stride / 2u;
    }
    let amax = scratch[0u];
${t.amaxBarrierNote}    workgroupBarrier();

${t.sumNote}    let empty = amax == neg_inf;
    var acc = 0.0;
    if (!empty) {
      var j = lid;
      while (j < live) {
        acc = acc + exp(s[base + j] - amax);
        j = j + ${Ir}u;
      }
    }
    scratch[lid] = acc;
    workgroupBarrier();
    var stride2 = ${Ir/2}u;
    while (stride2 > 0u) {
      if (lid < stride2) {
        scratch[lid] = scratch[lid] + scratch[lid + stride2];
      }
      workgroupBarrier();
      stride2 = stride2 / 2u;
    }
    if (lid == 0u) {
${t.emptyStatsNote}      var m = 0.0;
      var inv = 0.0;
      if (!empty) {
        m = amax;
        inv = 1.0 / scratch[0u];
      }
      stats[row * ${fr}u] = m;
      stats[row * ${fr}u + 1u] = inv;
    }
${t.tailBarrierNote}    workgroupBarrier();
    index = index + nwg.x;
  }
}
`,W2=e=>F2(e,{headerNote:"",live:mr(e),rowsNote:`  // The valid rows are the first rows of each z plane (**packed at the front**). With
  // total = 0 the loop is not entered, so dividing by rows or taking the remainder never divides
  // by 0 (the host records no dispatch for 0 either)
`,amaxBarrierNote:`    // Make sure scratch has been read before \u2461 overwrites it
`,sumNote:`    // \u2461 \u03A3 exp(S - amax). **An empty row (amax == -inf) never runs it** \u2014
    // exp(-inf - (-inf)) = exp(NaN) = NaN would enter the denominator
`,emptyStatsNote:`      // An empty row is (0.0, 0.0). \u2462's exp(-inf - 0) * 0 = 0 makes the output
      // **exactly 0**
`,tailBarrierNote:`    // Make sure scratch[0] has been read before the next row overwrites scratch[lid]
`}),U2=(e,t,n="f32")=>(En("attention_state_pv",e,n),`// karume attention_state_pv (states-form O = P @ V, f32${e?", sliding window":""}${t?", GQA":""}${So(n)})
${Gr}
${Mt}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> s: array<f32>;
@group(0) @binding(2) var<storage, read> stats: array<f32>;
@group(0) @binding(3) var<storage, read> ins_v: array<f32>;
@group(0) @binding(4) var<storage, read> slot_v: array<${Kt(n)}>;
@group(0) @binding(5) var<storage, read_write> out: array<f32>;
@group(0) @binding(6) var<uniform> lengths: Lengths;

${dn(e)}

${mr(e)}

${Bn()}${qn("slot_v",n)}

@compute @workgroup_size(${J}, ${ps})
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let d = gid.x;
  let local_row = gid.y;
  if (d >= params.depth || local_row >= params.rows_block) {
    return;
  }
  let z = gid.z;
  let at = (z * params.chunk_rows + params.row_offset + local_row) * params.depth + d;
  // Pad rows (row \u2265 Q): write **an exact 0** without scanning live and return (full-write holds =
  // ADR 0066 addendum 6's "the value is meaningless by contract" is pinned to 0). Empty rows \u2282 pad
  // rows, so this branch contains ADR 0067 decision 6's "empty row \u2192 exact 0" by construction and
  // also closes the 0\xB7NaN hole of a non-finite V
  if (local_row >= effective_rows(lengths.query)) {
    out[at] = 0.0;
    return;
  }
  let past = lengths.past;
  let live = live_columns(past, lengths.query);
  let base_col = column_base(past);
  let kv_plane = ${gr(t)};
  let s_row = z * params.rows_block + local_row;
  let s_base = s_row * params.col_cap;
  let amax = stats[s_row * ${fr}u];
  let inv = stats[s_row * ${fr}u + 1u];
  // The reduction is a sequential pass in ascending col (determinism). Outside the predicate S is
  // -inf, so p = 0 comes out **exactly**
  var acc = 0.0;
  for (var cl = 0u; cl < live; cl = cl + 1u) {
    let col = base_col + cl;
    let p = exp(s[s_base + cl] - amax) * inv;
    var value = 0.0;
    if (col < past) {
      value = ${xo("slot_v","(kv_plane * params.capacity + slot_row(col)) * params.depth + d",n)};
    } else {
      value = ins_v[(kv_plane * params.chunk_rows + (col - past)) * params.depth + d];
    }
    acc = acc + p * value;
  }
  out[at] = acc;
}
`),j2=8,hg=(e="f32")=>{let t=Nt,n=j2,r=i=>i===0?"":` + ${i*t}u`,o=i=>`      let col${i} = base_col + cl${r(i)};
      var v${i} = 0.0;
      if (col${i} < past) {
        v${i} = ${xo("slot_v",`(kv_plane * params.capacity + slot_row(col${i})) * params.depth + d`,e)};
      } else {
        v${i} = ins_v[(kv_plane * params.chunk_rows + (col${i} - past)) * params.depth + d];
      }`,a=i=>`      acc = acc + (exp(s[s_base + cl${r(i)}] - amax) * inv) * v${i};`,s=Array.from({length:n},(i,d)=>d);return`    // Batches of ${n} columns of this lane: the V loads of a batch are issued before its
    // multiply-adds (the single-column loop waited on one V load per dependent step). The additions
    // stay one per column in ascending col, so the sum is the one the single-column loop builds
    var cl = lane;
    while (cl + ${(n-1)*t}u < live) {
${s.map(o).join(`
`)}
${s.map(a).join(`
`)}
      cl = cl + ${n*t}u;
    }
    // The last columns of this lane (fewer than ${n}), one at a time
    while (cl < live) {
${o(0)}
${a(0)}
      cl = cl + ${t}u;
    }`},z2=(e,t,n="f32")=>(En("attention_state_pv (parallel)",e,n),`// karume attention_state_pv (states-form O = P @ V, f32, KV-parallel reduction${e?", sliding window":""}${t?", GQA":""}${So(n)})
${Gr}
${Mt}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> s: array<f32>;
@group(0) @binding(2) var<storage, read> stats: array<f32>;
@group(0) @binding(3) var<storage, read> ins_v: array<f32>;
@group(0) @binding(4) var<storage, read> slot_v: array<${Kt(n)}>;
@group(0) @binding(5) var<storage, read_write> out: array<f32>;
@group(0) @binding(6) var<uniform> lengths: Lengths;

${dn(e)}

${mr(e)}

${Bn()}${qn("slot_v",n)}

var<workgroup> scratch: array<f32, ${J*Nt}>;

@compute @workgroup_size(${J}, ${Nt})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>,
) {
  let d = wid.x * ${J}u + lid.x;
  let local_row = wid.y;
  let lane = lid.y;
  let z = wid.z;
  let in_depth = d < params.depth;
  let at = (z * params.chunk_rows + params.row_offset + local_row) * params.depth + d;
  // Pad rows (row \u2265 Q) do not scan live and are exactly 0 (the same contract as \u2462). The local row is
  // workgroup-uniform, so returning before the barrier is allowed. KV_LANES lanes point at the same
  // out[at], so as on ordinary rows only lane 0 writes (unsynchronised writes to the same element are
  // a WGSL data race even with equal values)
  if (local_row >= effective_rows(lengths.query)) {
    if (lane == 0u && in_depth) {
      out[at] = 0.0;
    }
    return;
  }
  let past = lengths.past;
  let live = live_columns(past, lengths.query);
  let base_col = column_base(past);
  let kv_plane = ${gr(t)};
  let s_row = z * params.rows_block + local_row;
  let s_base = s_row * params.col_cap;
  let amax = stats[s_row * ${fr}u];
  let inv = stats[s_row * ${fr}u + 1u];
  // Per-lane partial sum (ascending col, stride KV_LANES). A lane whose d is out of range does not
  // scan and contributes 0 (it does not return, so that it takes part in the barrier)
  var acc = 0.0;
  if (in_depth) {
${hg(n)}
  }
  scratch[lane * ${J}u + lid.x] = acc;
  workgroupBarrier();
  // Fixed-order tree reduction (stride 8 \u2192 4 \u2192 2 \u2192 1) \u2014 the basis of determinism
  var stride = ${Nt/2}u;
  while (stride > 0u) {
    if (lane < stride) {
      let mine = lane * ${J}u + lid.x;
      scratch[mine] = scratch[mine] + scratch[(lane + stride) * ${J}u + lid.x];
    }
    workgroupBarrier();
    stride = stride / 2u;
  }
  if (lane == 0u && in_depth) {
    out[at] = scratch[lid.x];
  }
}
`),yg=(e,t)=>{let{rowsBlock:n,rowOffset:r,chunkRows:o,depth:a,kvRepeat:s,window:i,capacity:d,colCap:c}=t;if(E(e,{rows_block:n,row_offset:r,chunk_rows:o,depth:a,kv_repeat:s,window:i,capacity:d,col_cap:c}),n<1||o<1||a<1||d<1||c<1)throw new $(`${e}: rows_block / chunk_rows / depth / capacity / col_cap must be positive integers (${n} / ${o} / ${a} / ${d} / ${c})`);if(Re(e,{col_cap:c},j2*Nt),s<1)throw new $(`${e}: kv_repeat must be a positive integer (${s})`);if(r+n>o)throw new $(`${e}: row block [${r}, ${r+n}) exceeds the chunk row count ${o}`);if(On(i)){if(i>d)throw new $(`${e}: window ${i} exceeds capacity ${d}`);let l=i-1+o;if(c<l)throw new $(`${e}: col_cap ${c} is below the sliding live limit ${l} (= W\u22121 + M)`)}else if(c<d)throw new $(`${e}: col_cap ${c} is below the full live limit ${d} (= C)`);if(!Number.isFinite(Math.fround(t.scale)))throw new $(`${e}: scale must be a finite number as f32 (${t.scale})`)},bg=e=>{yg("attention_state params",e);let t=new Uint32Array(12);return t[0]=e.rowsBlock,t[1]=e.rowOffset,t[2]=e.chunkRows,t[3]=e.depth,t[4]=e.kvRepeat,t[5]=e.window,t[6]=e.capacity,t[7]=e.colCap,t[8]=pg,new Float32Array(t.buffer)[9]=e.scale,t},q2=e=>{yg("attention_state_qk (tiled) params",e);let t=new Uint32Array(12);return t[0]=e.rowsBlock,t[1]=e.colCap,t[2]=e.depth,t[3]=e.rowOffset,t[4]=e.chunkRows,t[5]=e.kvRepeat,t[6]=e.window,t[7]=e.capacity,t[8]=pg,new Float32Array(t.buffer)[9]=e.scale,t},K2=e=>{yg("attention_state_pv (tiled) params",e);let t=new Uint32Array(8);return t[0]=e.rowsBlock,t[1]=e.depth,t[2]=e.colCap,t[3]=e.rowOffset,t[4]=e.chunkRows,t[5]=e.kvRepeat,t[6]=e.window,t[7]=e.capacity,t},wg=(e,t,n,r,o)=>{if(E("attention_state_stats params",{batch_heads:e,rows_block:t,row_offset:n,col_cap:r,window:o}),e<1||t<1||r<1)throw new $(`attention_state_stats params: batch_heads / rows_block / col_cap must be positive integers (${e} / ${t} / ${r})`);if(Re("attention_state_stats params",{col_cap:r},Ir),On(o)&&r<o)throw new $(`attention_state_stats params: col_cap ${r} is below the sliding live limit ${o} (= W\u22121 + M with the minimum M = 1)`);let a=new Uint32Array(8);return a[0]=e,a[1]=t,a[2]=n,a[3]=r,a[4]=o,a[5]=pg,a},ZO=(e,t)=>On(e)?t-Math.min(t,e-1):0,Zl=(e,t,n)=>t-ZO(e,t)+n,ma=(e,t,n)=>Math.min(e,Math.max(0,n-t)),V2=(e,t)=>{if(E(e,{query:t}),t<1)throw new $(`${e}: queryLength must be at least 1 (${t})`)},Jl=(e,t,n)=>{E(e,{past:t}),V2(e,n)},hr=(e,t)=>{let{batchHeads:n,rowsBlock:r,rowOffset:o,depth:a,window:s}=t;if(E(e,{batch_heads:n,rows_block:r,row_offset:o,depth:a,window:s}),n<1||r<1||a<1)throw new $(`${e}: batchHeads / rowsBlock / depth must be positive integers (${n} / ${r} / ${a})`)},H2=(e,t,n,r,o)=>{hr(`${o} \u2460QK`,e),Jl(`${o} \u2460QK`,t,n);let a=Zl(e.window,t,n),s=ma(e.rowsBlock,e.rowOffset,n);return[D(a,J,r,`${o} \u2460QK`),D(s,ps,r,`${o} \u2460QK`),D(e.batchHeads,1,r,`${o} \u2460QK`)]},Y2=(e,t,n,r,o)=>{hr(`${o} \u2460'QK`,e),Jl(`${o} \u2460'QK`,t,n);let a=Zl(e.window,t,n),s=ma(e.rowsBlock,e.rowOffset,n);return[D(a,J,r,`${o} \u2460'QK`),D(s,1,r,`${o} \u2460'QK`),D(e.batchHeads,1,r,`${o} \u2460'QK`)]},Q2=(e,t,n,r,o,a)=>{let s=`${a} \u2460'QK(fold)`;if(hr(s,e),Jl(s,n,r),mg(t,s),e.batchHeads%t!==0)throw new $(`${s}: B\xB7H ${e.batchHeads} is not a multiple of F = ${t}`);let i=Zl(e.window,n,r),d=ma(e.rowsBlock,e.rowOffset,r);return[D(i,fg,o,s),D(d,1,o,s),D(e.batchHeads/t,1,o,s)]},X2=(e,t,n,r,o,a)=>{hr(`${a} \u2460\u209CQK`,e),Jl(`${a} \u2460\u209CQK`,n,r);let s=zn(t),i=Zl(e.window,n,r),d=ma(e.rowsBlock,e.rowOffset,r);return[D(i,Q(s),o,`${a} \u2460\u209CQK`),D(d,Y(s),o,`${a} \u2460\u209CQK`),D(e.batchHeads,1,o,`${a} \u2460\u209CQK`)]},Z2=(e,t,n,r)=>{hr(`${r} \u2461stats`,e),V2(`${r} \u2461stats`,t);let o=ma(e.rowsBlock,e.rowOffset,t);return[X(e.batchHeads*o,1,n),1,1]},J2=(e,t,n)=>(hr(`${n} \u2462PV`,e),[D(e.depth,J,t,`${n} \u2462PV`),D(e.rowsBlock,ps,t,`${n} \u2462PV`),D(e.batchHeads,1,t,`${n} \u2462PV`)]),kg=(e,t,n)=>(hr(`${n} \u2462'PV`,e),[D(e.depth,J,t,`${n} \u2462'PV`),D(e.rowsBlock,1,t,`${n} \u2462'PV`),D(e.batchHeads,1,t,`${n} \u2462'PV`)]),e$=(e,t,n,r)=>{hr(`${r} \u2462\u209CPV`,e);let o=zn(t);return[D(e.depth,Q(o),n,`${r} \u2462\u209CPV`),D(e.rowsBlock,Y(o),n,`${r} \u2462\u209CPV`),D(e.batchHeads,1,n,`${r} \u2462\u209CPV`)]},$g=(e,t=fa)=>`fn column_base(past: u32) -> u32 {
  return ${e?`past - min(past, ${t}.window)`:"0u"};
}

fn live_columns(past: u32, query: u32) -> u32 {
  return ${e?`min(past, ${t}.window)`:"past"};
}`,JO=(e,t=fa)=>`fn in_window(col: u32, past: u32) -> bool {
  return col < past${e?` && (past - 1u - col) < ${t}.window`:""};
}`,t$=(e,t,n="f32")=>`attention_state_qk:v1:f32:wg${J}x${It}:par:ro${Gt(e,t)}${Pn(n)}`,n$=e=>`attention_state_stats:v2:f32:wg${Ir}:ro${Gt(e,!1)}`,r$=(e,t,n="f32")=>`attention_state_pv:v1:f32:wg${J}x${Nt}:par:ro${Gt(e,t)}${Pn(n)}`,o$=(e,t,n="f32")=>(En("attention_state_qk (readonly)",e,n),`// karume attention_state_qk (states-form S materialisation, f32, D-parallel reduction, readonly = past only${e?", sliding window":""}${t?", GQA":""}${So(n)})
${Gr}
${Mt}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> q: array<f32>;
@group(0) @binding(2) var<storage, read> slot_k: array<${Kt(n)}>;
@group(0) @binding(3) var<storage, read_write> s: array<f32>;
@group(0) @binding(4) var<uniform> lengths: Lengths;

${dn(e)}

${$g(e)}

${JO(e)}

${Bn()}${qn("slot_k",n)}

${zi("score_slot","slot_k",It,n)}

var<workgroup> scratch: array<f32, ${J*It}>;

@compute @workgroup_size(${J}, ${It})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>,
) {
  let local_row = wid.y;
  if (local_row >= effective_rows(lengths.query)) {
    return;
  }
  let past = lengths.past;
  let live = live_columns(past, lengths.query);
  let cl = wid.x * ${J}u + lid.x;
  let lane = lid.y;
  let z = wid.z;
  let col = column_base(past) + cl;
  let row = params.row_offset + local_row;
  let q_base = (z * params.chunk_rows + row) * params.depth;
  let kv_plane = ${gr(t)};
  // Only the slot (past) is read. The edge tile (cl \u2265 live) does not run the dot product and **does
  // not return either** (the barrier below sits only inside uniform control flow)
  let inside = cl < live && in_window(col, past);
  var acc = 0.0;
  if (inside) {
    acc = score_slot(q_base, (kv_plane * params.capacity + slot_row(col)) * params.depth, lane);
  }
  scratch[lane * ${J}u + lid.x] = acc;
  workgroupBarrier();
  // Fixed-order tree reduction (stride 8 \u2192 4 \u2192 2 \u2192 1) \u2014 the basis of determinism
  var stride = ${It/2}u;
  while (stride > 0u) {
    if (lane < stride) {
      let mine = lane * ${J}u + lid.x;
      scratch[mine] = scratch[mine] + scratch[(lane + stride) * ${J}u + lid.x];
    }
    workgroupBarrier();
    stride = stride / 2u;
  }
  // -inf outside the predicate. The live range is **always written, even outside the predicate**
  // (otherwise \u2461 consumes the previous leftovers)
  if (lane == 0u && cl < live) {
    var value = bitcast<f32>(params.neg_inf);
    if (inside) {
      value = scratch[lid.x];
    }
    s[(z * params.rows_block + local_row) * params.col_cap + cl] = value;
  }
}
`),a$=e=>F2(e,{headerNote:", readonly = past only",live:$g(e),rowsNote:"",amaxBarrierNote:"",sumNote:`    // \u2461 \u03A3 exp(S - amax). **An empty row (amax == -inf, including P = 0 with 0 columns)
    // never runs it**
`,emptyStatsNote:"",tailBarrierNote:""}),s$=(e,t,n="f32")=>(En("attention_state_pv (readonly)",e,n),`// karume attention_state_pv (states-form O = P @ V, f32, KV-parallel reduction, readonly = past only${e?", sliding window":""}${t?", GQA":""}${So(n)})
${Gr}
${Mt}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> s: array<f32>;
@group(0) @binding(2) var<storage, read> stats: array<f32>;
@group(0) @binding(3) var<storage, read> slot_v: array<${Kt(n)}>;
@group(0) @binding(4) var<storage, read_write> out: array<f32>;
@group(0) @binding(5) var<uniform> lengths: Lengths;

${dn(e)}

${$g(e)}

${Bn()}${qn("slot_v",n)}

var<workgroup> scratch: array<f32, ${J*Nt}>;

@compute @workgroup_size(${J}, ${Nt})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>,
) {
  let d = wid.x * ${J}u + lid.x;
  let local_row = wid.y;
  let lane = lid.y;
  let z = wid.z;
  let in_depth = d < params.depth;
  let at = (z * params.chunk_rows + params.row_offset + local_row) * params.depth + d;
  if (local_row >= effective_rows(lengths.query)) {
    if (lane == 0u && in_depth) {
      out[at] = 0.0;
    }
    return;
  }
  let past = lengths.past;
  let live = live_columns(past, lengths.query);
  let base_col = column_base(past);
  let kv_plane = ${gr(t)};
  let s_row = z * params.rows_block + local_row;
  let s_base = s_row * params.col_cap;
  let amax = stats[s_row * ${fr}u];
  let inv = stats[s_row * ${fr}u + 1u];
  // Per-lane partial sum (ascending col, stride KV_LANES). Only the slot (past) is read
  var acc = 0.0;
  if (in_depth) {
    for (var cl = lane; cl < live; cl = cl + ${Nt}u) {
      let col = base_col + cl;
      let p = exp(s[s_base + cl] - amax) * inv;
      acc = acc + p * ${xo("slot_v","(kv_plane * params.capacity + slot_row(col)) * params.depth + d",n)};
    }
  }
  scratch[lane * ${J}u + lid.x] = acc;
  workgroupBarrier();
  var stride = ${Nt/2}u;
  while (stride > 0u) {
    if (lane < stride) {
      let mine = lane * ${J}u + lid.x;
      scratch[mine] = scratch[mine] + scratch[(lane + stride) * ${J}u + lid.x];
    }
    workgroupBarrier();
    stride = stride / 2u;
  }
  if (lane == 0u && in_depth) {
    out[at] = scratch[lid.x];
  }
}
`);var eB=(e,t)=>On(e)?Math.min(t,e):t,i$=(e,t,n,r)=>{hr(`${r} \u2460'QK(ro)`,e),E(`${r} \u2460'QK(ro)`,{past:t});let o=eB(e.window,t),a=ma(e.rowsBlock,e.rowOffset,1);return[D(o,J,n,`${r} \u2460'QK(ro)`),D(a,1,n,`${r} \u2460'QK(ro)`),D(e.batchHeads,1,n,`${r} \u2460'QK(ro)`)]},d$=(e,t,n)=>{hr(`${n} \u2461stats(ro)`,e);let r=ma(e.rowsBlock,e.rowOffset,1);return[X(e.batchHeads*r,1,t),1,1]},c$=(e,t,n)=>kg(e,t,`${n}(ro)`);var l$=e=>e==="f16"?2:4,eu=(e,t)=>e%4===0&&t%4===0,ga=e=>e==="f16"?":s16":"",_o=e=>e==="f16"?", S in f16 storage (pack2x16float)":"",Ao=(e,t)=>e==="f16"?"u32":t,tu=(e,t)=>t==="f16"?`
// Quad read of f16 storage: quad q = the 2 words ${e}[2q] and ${e}[2q + 1] (unpack is exact)
fn score_quad(q: u32) -> vec4<f32> {
  let w = q * 2u;
  let lo = unpack2x16float(${e}[w]);
  let hi = unpack2x16float(${e}[w + 1u]);
  return vec4<f32>(lo.x, lo.y, hi.x, hi.y);
}
`:"",u$=(e,t)=>t==="f16"?`
// Decode of f16 storage: element i = unpack2x16float(${e}[i / 2])[i % 2]
// (the parity of the flat index picks the half of the pair)
fn score_at(i: u32) -> f32 {
  let pair = unpack2x16float(${e}[i >> 1u]);
  return select(pair.x, pair.y, (i & 1u) == 1u);
}
`:"",nu=(e,t)=>t==="f16"?`
// Quad write of f16 storage: **this pack2x16float is the only rounding point** (the v4 path owns
// the 2 words exclusively)
fn score_store(q: u32, value: vec4<f32>) {
  let w = q * 2u;
  ${e}[w] = pack2x16float(value.xy);
  ${e}[w + 1u] = pack2x16float(value.zw);
}
`:"",ru=(e,t,n)=>t==="f16"?`score_quad(${n})`:`${e}[${n}]`,p$=(e,t,n)=>t==="f16"?`score_at(${n})`:`${e}[${n}]`,ou=(e,t,n,r)=>t==="f16"?`score_store(${n}, ${r});`:`${e}[${n}] = ${r};`,ha=(e,t,n,r=!1)=>{if(t==="f16"){if(r)throw new $(`${e}: f16 storage of S (s16) and f16 tile compute (c16) cannot be given together (c16 is a different form that holds S as array<f16> \u2014 give only one of attentionScoreStorage and attentionCompute)`);if(!n)throw new $(`${e}: f16 storage of S (s16) is for the v4 path only (a partial write on the scalar path becomes a read-modify-write of the same u32 word)`)}};var vt=(e,t,n)=>{if(t==="i4"!=(n!==void 0))throw new $(`${e}: groupSize must be passed together with i4 weight storage (weight=${t})`);if(n===void 0)return;let r=Math.log2(n);if(!Number.isInteger(r)||n<16)throw new $(`${e}: i4 group_size ${n} is not a power of two that is at least 16`);return r},Vt=e=>e===void 0?"":`g${e}`,Ve=e=>e==="f32"?"":e==="f16"?":wf16":e==="bf16"?":wbf16":e==="i8"?":wi8":e==="i2"?":wi2":":wi4",cn=(e,t=!1)=>e==="f32"?t?"vec4<f32>":"f32":"u32",St=e=>e==="f32"?"":e==="f16"?", f16 weight storage":e==="bf16"?", bf16 weight storage":e==="i8"?", i8 weight storage":e==="i2"?", i2 weight storage":", i4 weight storage",at="wscale_v",ln=(e,t,n,r=!1)=>t==="f32"?"":t==="f16"?r?`
// quad decode of f16 storage: elements i..i+3 = the two words ${e}[i / 2] and ${e}[i / 2 + 1]
fn dequant4(i: u32) -> vec4<f32> {
  let lo = unpack2x16float(${e}[i >> 1u]);
  let hi = unpack2x16float(${e}[(i >> 1u) + 1u]);
  return vec4<f32>(lo.x, lo.y, hi.x, hi.y);
}
`:`
// decode of f16 storage: element i = unpack2x16float(${e}[i / 2])[i % 2]
// (the parity of the flat index picks the half)
fn dequant(i: u32) -> f32 {
  let pair = unpack2x16float(${e}[i >> 1u]);
  return select(pair.x, pair.y, (i & 1u) == 1u);
}
`:t==="bf16"?r?`
// quad decode of bf16 storage: elements i..i+3 = the two words ${e}[i / 2] and ${e}[i / 2 + 1]
// (bf16 is the upper 16 bits of an f32)
fn dequant4(i: u32) -> vec4<f32> {
  let lo = ${e}[i >> 1u];
  let hi = ${e}[(i >> 1u) + 1u];
  return bitcast<vec4<f32>>(vec4<u32>(lo << 16u, lo & 0xFFFF0000u, hi << 16u, hi & 0xFFFF0000u));
}
`:`
// decode of bf16 storage: element i = the lower / upper 16 bits of ${e}[i / 2] moved to the top
// of an f32 (the parity of the flat index picks)
fn dequant(i: u32) -> f32 {
  let word = ${e}[i >> 1u];
  return bitcast<f32>(select(word << 16u, word & 0xFFFF0000u, (i & 1u) == 1u));
}
`:t==="i2"?r?`
@group(0) @binding(${n}) var<storage, read> wscale: array<f32>;

// INT2: u = q + 2 from the low 2 bits upward. The dequantization multiply is per element.
fn dequant4(i: u32, scale: f32) -> vec4<f32> {
  let byte = (${e}[i >> 4u] >> ((i & 15u) * 2u)) & 255u;
  let q = vec4<i32>(vec4<u32>(byte, byte >> 2u, byte >> 4u, byte >> 6u) & vec4<u32>(3u)) - vec4<i32>(2);
  return vec4<f32>(q) * scale;
}
`:`
@group(0) @binding(${n}) var<storage, read> wscale: array<f32>;

// INT2: 16 elements per word. The word and the position in it come from the flat index.
fn dequant(i: u32, scale: f32) -> f32 {
  let u = (${e}[i >> 4u] >> ((i & 15u) * 2u)) & 3u;
  return f32(i32(u) - 2) * scale;
}
`:t==="i4"?r?`
@group(0) @binding(${n}) var<storage, read> wscale: array<f32>;

// quad decode of i4 storage: elements i..i+3 = two bytes of the same word (i is a multiple of 4 \u2014
// crosses neither a word nor a group); restored as f32(i32(u) \u2212 8) \xB7 scale with a per-component f32
// multiply (the same rounding as the CPU decode in format/i4.ts)
fn dequant4(i: u32, scale: f32) -> vec4<f32> {
  let bytes = unpack4xU8(${e}[i >> 3u]);
  let b0 = bytes[(i >> 1u) & 3u];
  let b1 = bytes[((i >> 1u) & 3u) + 1u];
  return vec4<f32>(
    f32(i32(b0 & 0xFu) - 8),
    f32(i32(b0 >> 4u) - 8),
    f32(i32(b1 & 0xFu) - 8),
    f32(i32(b1 >> 4u) - 8),
  ) * scale;
}
`:`
@group(0) @binding(${n}) var<storage, read> wscale: array<f32>;

// decode of i4 storage: element i = f32(i32(nibble) \u2212 8) \xB7 scale
// (1 word = 8 elements. The flat index gives word i/8, byte (i/2)%4, nibble i%2 \u2014 ADR 0069)
fn dequant(i: u32, scale: f32) -> f32 {
  let byte = unpack4xU8(${e}[i >> 3u])[(i >> 1u) & 3u];
  let nibble = select(byte & 0xFu, byte >> 4u, (i & 1u) == 1u);
  return f32(i32(nibble) - 8) * scale;
}
`:r?`
@group(0) @binding(${n}) var<storage, read> wscale: array<f32>;

// quad decode of i8 storage: elements i..i+3 = f32(unpack4xI8(${e}[i / 4])) \xB7 scale
// (4 elements in one word)
// MUST: i is a multiple of 4 (called only from the v4 path) \u2014 crossing a word scatters the 4
// elements over different rows
fn dequant4(i: u32, scale: f32) -> vec4<f32> {
  return vec4<f32>(unpack4xI8(${e}[i >> 2u])) * scale;
}
`:`
@group(0) @binding(${n}) var<storage, read> wscale: array<f32>;

// decode of i8 storage: element i = f32(unpack4xI8(${e}[i / 4])[i % 4]) \xB7 scale
// (the flat index gives the word and the position. The scale is per output channel \u2014 ADR 0019)
fn dequant(i: u32, scale: f32) -> f32 {
  return f32(unpack4xI8(${e}[i >> 2u])[i & 3u]) * scale;
}
`,f$=e=>`
// integer-lane decode of i4 storage: flat elements i..i+3 (i a multiple of 4) \u2192 a u32 of four i8
// lanes. 1 word = 8 elements, so the 4 elements are the upper or lower 16 bits of the word
// ((i >> 2) & 1 picks). Restored as q = u \u2212 8 **as an integer** (the scale is applied by the f32
// flush at the group boundary \u2014 ADR 0069 decision 4)
fn i4lanes(i: u32) -> u32 {
  let half = (${e}[i >> 3u] >> (((i >> 2u) & 1u) * 16u)) & 0xFFFFu;
  let u = vec4<u32>(half, half >> 4u, half >> 8u, half >> 12u) & vec4<u32>(0xFu);
  return pack4xI8(vec4<i32>(u) - vec4<i32>(8));
}
`,Lt=(e,t,n,r=at)=>e==="i8"||e==="i2"?`
${n}// the output channel's scale is loop-invariant \u2014 not re-read per weight element (ADR 0019)
${n}let ${r} = wscale[${t}];`:"",pt=(e,t,n,r)=>t==="f32"?`${e}[${n}]`:t==="f16"||t==="bf16"?`dequant(${n})`:`dequant(${n}, ${r})`,vg=(e,t,n,r)=>t==="f32"?`${e}[(${n}) >> 2u]`:t==="f16"||t==="bf16"?`dequant4(${n})`:`dequant4(${n}, ${r})`;var ya=32,xt=5,xg=4,Ht=e=>{let t=ko();return{...t,wgY:e/t.regM}},un=(e,t)=>e%4===0&&t%4===0,b$=e=>e===void 0?ko():zn(e),Mr=(e,t,n,r)=>{let o=n??b$(t);return`${Ui(o)}${e?"v4":""}${r&&o.form!==void 0?`:${o.form}`:""}`},ys=e=>e==="f16"?":c16":"",Ce=(e,t,n,r)=>{E(`${e} params`,{m:t,n,k:r});let o=new Uint32Array(4);return o[0]=t,o[1]=n,o[2]=r,o},Ro=(e,t,n)=>{if(E(e,{row_offset:n.offset,rows_full:n.rowsFull}),n.offset+t>n.rowsFull)throw new $(`${e}: rows [${n.offset}, ${n.offset+t}) exceed the full M ${n.rowsFull}`)},tB=new Set(["bmm","attention_qk","attention_state_qk","attention_pv","attention_state_pv","conv1d","conv2d"]),au=(e,t)=>tB.has(e)?`${t} + `:"",qi=(e,t)=>e==="f16"?`f16(${t})`:t,nB=(e,t)=>e==="f16"?`vec4<f16>(${t})`:t,_g=e=>e==="f16"?"f16":"f32",Ag=e=>e==="f16"?"vec4<f16>":"vec4<f32>",su=(e,t)=>{let n=t==="f16"?2:4;return $t(Y(e)*le*n)+$t(le*Ke(e)*z*n)},du=e=>e?`  let k4 = dims.k / ${z}u;
  let n4 = dims.n / ${z}u;
`:"",ae=e=>Array.from({length:e},(t,n)=>n),Dt=e=>e===0?"":` + ${e}u`,gs=e=>e===0?at:`${at}${e}`,Rg=(e,t,n,r=!1)=>{let o=t?"k4":"dims.k",a=t?"n4":"dims.n",s=n==="a"?"dims.rows_full":"dims.m",i=n==="a"?` + dims.row_offset * ${o}`:"",d=n==="c"?"dims.rows_full":"dims.m",c=n==="c"?` + dims.row_offset * ${a}`:"",l=r?"(wid.z / dims.kv_repeat)":"wid.z";return`  // The batch is uniform per workgroup (one z index = the tiles of one batch) \u2014 the premise for the
  // inner workgroupBarrier to meet WGSL's uniformity requirement${t?". MUST: base is in quad units (building it in element units reads the next batch)":""}${n===void 0?"":`
  // Row window (${n==="a"?"A = read q starting at row row_offset of the full M":"C = write the output starting at row row_offset of the full M"}).
  // The other side is counted from 0 as a block of m rows`}${r?`
  // GQA (ADR 0067 decision 2): only K / V map to the kv-head (wid.z / r = b\xB7Hkv + h/r).
  // q / S / O / row statistics stay on the q-head`:""}
  let abase = wid.z * ${s} * ${o}${i};
${e==="attention_qk"?`  let bbase = ${l} * dims.n * dims.k;
`:`  let bbase = ${l} * dims.k * ${a};
`}  let cbase = wid.z * ${d} * ${a}${c};
${e==="attention_pv"?`  let rbase = wid.z * dims.m;
`:""}`},cu=e=>e.form==="tas-tb-un",iu=e=>e.form!==void 0,w$=e=>cu(e)?`aq * ${z*Y(e)}u + ar`:`ar * ${le}u + aq * ${z}u`,k$=(e,t)=>cu(e)?t:t*le,fs=(e,t)=>cu(e)?t*Y(e):t,bs=(e,t,n)=>{let r=Tr(e),o=n?"k4":"dims.k",a=ae(wo(e)).map(s=>s===0?`  let arow0 = wid.y * ${Y(e)}u + ar;
  let arow_base0 = ${au(t,"abase")}arow0 * ${o};
  let sa_base0 = ${w$(e)};`:`  let arow${s} = arow0 + ${s*r}u;
  let arow_base${s} = arow_base0 + ${s*r}u * ${o};
  let sa_base${s} = sa_base0 + ${k$(e,s*r)}u;`).join(`
`);return`  // A tile assignment (${Y(e)} rows \xD7 ${Ze} quads over ${sn(e)} threads in ${wo(e)} rounds)
  let ar = tid / ${Ze}u;
  let aq = tid % ${Ze}u;
${a}`},rB={rows:"dims.m",k:"dims.k"},ws=(e,t,n,r,o="f32",a="f32",s=rB)=>{let i=ae(wo(e)).map(d=>{let c=p=>r===void 0?p:r(p,d),l=ru(t,a,`arow_base${d} + t * ${Ze}u + aq`),u=n?r===void 0?`    if (arow${d} < ${s.rows} && ak0 < ${s.k}) {
      av${d} = ${l};
    }`:`    if (arow${d} < ${s.rows} && ak0 < ${s.k}) {
      let raw${d} = ${l};
      av${d} = vec4<f32>(
        ${["x","y","z","w"].map(p=>c(`raw${d}.${p}`)).join(`,
        `)},
      );
    }`:`    if (arow${d} < ${s.rows}) {
      if (ak0 < ${s.k}) {
        av${d}.x = ${c(`${t}[arow_base${d} + ak0]`)};
      }
      if (ak0 + 1u < ${s.k}) {
        av${d}.y = ${c(`${t}[arow_base${d} + ak0 + 1u]`)};
      }
      if (ak0 + 2u < ${s.k}) {
        av${d}.z = ${c(`${t}[arow_base${d} + ak0 + 2u]`)};
      }
      if (ak0 + 3u < ${s.k}) {
        av${d}.w = ${c(`${t}[arow_base${d} + ak0 + 3u]`)};
      }
    }`;return`    var av${d} = vec4<f32>(0.0);
${u}
    sa[sa_base${d}] = ${qi(o,`av${d}.x`)};
    sa[sa_base${d} + ${fs(e,1)}u] = ${qi(o,`av${d}.y`)};
    sa[sa_base${d} + ${fs(e,2)}u] = ${qi(o,`av${d}.z`)};
    sa[sa_base${d} + ${fs(e,3)}u] = ${qi(o,`av${d}.w`)};`}).join(`
`);return`    // Fill out-of-range entries with 0. They do not contribute to the inner product, so
    // remainder shapes give the same result
    let ak0 = t * ${le}u + aq * ${z}u;
${i}`},Pg=(e,t)=>{let n=pa(e),r=Ke(e),o=ae(Ct(e)).slice(1).map(a=>`
  let bk${a} = bk0 + ${a*n}u;`).join("");return`  // B tile assignment (K ${le} rows \xD7 ${r} column quads over ${sn(e)} threads in ${Ct(e)} rounds)
  let bk0 = tid / ${r}u;
  let bcq = tid % ${r}u;
  ${t?`let bc4 = wid.x * ${r}u + bcq;`:`let bcol = wid.x * ${Q(e)}u + bcq * ${z}u;`}${o}`},$$=(e,t,n,r,o="f32")=>ae(Ct(e)).map(a=>`    let brow${a} = t * ${le}u + bk${a};
    var bv4_${a} = vec4<f32>(0.0);
${r?`    if (brow${a} < dims.k && bc4 < n4) {
      bv4_${a} = ${t}[${au(n,"bbase")}brow${a} * n4 + bc4];
    }`:`    if (brow${a} < dims.k) {
      let brow_base = ${au(n,"bbase")}brow${a} * dims.n;
      if (bcol < dims.n) {
        bv4_${a}.x = ${t}[brow_base + bcol];
      }
      if (bcol + 1u < dims.n) {
        bv4_${a}.y = ${t}[brow_base + bcol + 1u];
      }
      if (bcol + 2u < dims.n) {
        bv4_${a}.z = ${t}[brow_base + bcol + 2u];
      }
      if (bcol + 3u < dims.n) {
        bv4_${a}.w = ${t}[brow_base + bcol + 3u];
      }
    }`}
    sb[bk${a} * ${Ke(e)}u + bcq] = ${nB(o,`bv4_${a}`)};`).join(`
`),ms=["x","y","z","w"],Eg=(e,t,n)=>{let r=a=>ms.map((s,i)=>`        sb[sb_base${n}${Dt(i*Ke(e))}].${a} = ${qi(t,`wv${n}.${s}`)};`).join(`
`),o=ms.map((a,s)=>`      ${s===ms.length-1?"default":`case ${s}u`}: {
${r(a)}
      }`).join(`
`);return`    switch wsl${n} {
${o}
    }`},oB=(e,t)=>{let n=Tr(e),r=Ke(e),o=ae(jn(e)).map(a=>a===0?`  let wc0 = tid / ${Ze}u;
  let wq = tid % ${Ze}u;
  let wcol0 = wid.x * ${Q(e)}u + wc0;${Lt(t,"min(wcol0, dims.n - 1u)","  ",gs(0))}
  let wrow_base0 = wcol0 * dims.k;
  // Placed transposed on the shared-memory side
  // (column quad = wc / ${z}, component = wc % ${z})
  let wsq0 = wc0 / ${z}u;
  let wsl0 = wc0 % ${z}u;
  let sb_base0 = (wq * ${z}u) * ${r}u + wsq0;`:`  let wc${a} = wc0 + ${a*n}u;
  let wcol${a} = wcol0 + ${a*n}u;${Lt(t,`min(wcol${a}, dims.n - 1u)`,"  ",gs(a))}
  let wrow_base${a} = wcol${a} * dims.k;
  let wsq${a} = wc${a} / ${z}u;
  let wsl${a} = wc${a} % ${z}u;
  let sb_base${a} = (wq * ${z}u) * ${r}u + wsq${a};`).join(`
`);return`  // W tile assignment (${Q(e)} output channels \xD7 ${Ze} quads over ${sn(e)} threads in ${jn(e)} rounds)
${o}`},aB=(e,t,n,r,o="f32",a)=>{let s=c=>n==="i4"?`
      let wgs${c} = wscale[wcol${c} * (dims.k >> ${a}u) + (wk0 >> ${a}u)];`:"",i=c=>n==="i4"?`wgs${c}`:gs(c),d=ae(jn(e)).map(c=>`    var wv${c} = vec4<f32>(0.0);
${r?`    if (wcol${c} < dims.n && wk0 < dims.k) {${s(c)}
      wv${c} = ${vg(t,n,`wrow_base${c} + wk0`,i(c))};
    }`:`    if (wcol${c} < dims.n) {
      let wbase = wrow_base${c} + wk0;${s(c)}
      if (wk0 < dims.k) {
        wv${c}.x = ${pt(t,n,"wbase",i(c))};
      }
      if (wk0 + 1u < dims.k) {
        wv${c}.y = ${pt(t,n,"wbase + 1u",i(c))};
      }
      if (wk0 + 2u < dims.k) {
        wv${c}.z = ${pt(t,n,"wbase + 2u",i(c))};
      }
      if (wk0 + 3u < dims.k) {
        wv${c}.w = ${pt(t,n,"wbase + 3u",i(c))};
      }
    }`}
${Eg(e,o,c)}`).join(`
`);return`    let wk0 = t * ${le}u + wq * ${z}u;
${d}`},sB=e=>{let t=Tr(e),n=Ke(e),r=ae(jn(e)).map(o=>o===0?`  let wc0 = tid / ${Ze}u;
  let wq = tid % ${Ze}u;
  let wcol0 = wid.x * ${Q(e)}u + wc0;
  let krow_base0 = bbase + wcol0 * dims.k;
  let wsq0 = wc0 / ${z}u;
  let wsl0 = wc0 % ${z}u;
  let sb_base0 = (wq * ${z}u) * ${n}u + wsq0;`:`  let wc${o} = wc0 + ${o*t}u;
  let wcol${o} = wcol0 + ${o*t}u;
  let krow_base${o} = krow_base0 + ${o*t}u * dims.k;
  let wsq${o} = wc${o} / ${z}u;
  let wsl${o} = wc${o} % ${z}u;
  let sb_base${o} = (wq * ${z}u) * ${n}u + wsq${o};`).join(`
`);return`  // k tile assignment (${Q(e)} columns (N) \xD7 ${Ze} quads over ${sn(e)} threads in ${jn(e)} rounds).
  // k is read as [N,D] as is and **placed transposed on the shared-memory side** (the same
  // structure as linear's weight read)
${r}`},iB=(e,t,n="f32")=>{let r=ae(jn(e)).map(o=>`    var wv${o} = vec4<f32>(0.0);
${t?`    if (wcol${o} < dims.n && wk0 < dims.k) {
      wv${o} = k[(krow_base${o} + wk0) >> 2u];
    }`:`    if (wcol${o} < dims.n) {
      if (wk0 < dims.k) {
        wv${o}.x = k[krow_base${o} + wk0];
      }
      if (wk0 + 1u < dims.k) {
        wv${o}.y = k[krow_base${o} + wk0 + 1u];
      }
      if (wk0 + 2u < dims.k) {
        wv${o}.z = k[krow_base${o} + wk0 + 2u];
      }
      if (wk0 + 3u < dims.k) {
        wv${o}.w = k[krow_base${o} + wk0 + 3u];
      }
    }`}
    // Half-scale contract (ADR 0023): scale is applied to **both** the q side and the k side.
    // Out-of-range entries stay 0 and 0 \xB7 scale = 0, so the outcome of remainder tiles does not
    // change
    wv${o} = wv${o} * dims.scale;
${Eg(e,n,o)}`).join(`
`);return`    let wk0 = t * ${le}u + wq * ${z}u;
${r}`},v$=(e,t="dims.m")=>`  // On edge tiles arow >= m can happen, so the index falls back to 0 (the value read is used only in the
  // arow < m branch). Reading stats out of range is itself safe under WGSL's bounded access
${ae(wo(e)).map(r=>`  let stat_at${r} = select(0u, (rbase + arow${r}) * 2u, arow${r} < ${t});
  let row_max${r} = stats[stat_at${r}];
  let row_inv${r} = stats[stat_at${r} + 1u];`).join(`
`)}`,ba=(e,t,n,r,o,a=!1,s="f32",i=!1,d=!1,c=!1)=>{let l=au(n,"cbase"),u=h=>d?`(orow${h} + dims.row_offset)`:`orow${h}`,p=c?`  let neg_inf = bitcast<f32>(dims.neg_inf);
`:"",f=bo(e),m=ae(e.regM).map(h=>h===0?`  let orow0 = wid.y * ${Y(e)}u + lid.y * ${e.regM}u;`:`  let orow${h} = orow0 + ${h}u;`).join(`
`);if(r){let h=ae(f).map(k=>k===0?`  let ocq0 = wid.x * ${Ke(e)}u + lid.x${f===1||iu(e)?"":` * ${f}u`};`:`  let ocq${k} = ocq0 + ${iu(e)?k*e.wgX:k}u;`).join(`
`),b=ae(f).map(k=>{let x=o?`
    // n % ${z} == 0 and ocq${k} < n4, so oc + ${z-1} < n (bias is always f32 \u2014 ADR 0006)
    let oc = ocq${k} * ${z}u;
    let biasv = vec4<f32>(bias[oc], bias[oc + 1u], bias[oc + 2u], bias[oc + 3u]);`:"",v=ae(e.regM).map(S=>{let _=`acc${S}_${k}`,A=i||c?"sv":_,P=o?`${A} + biasv`:a?`vec4<f16>(${A})`:A,C=i?`      let sv = ${_} + mask[${u(S)} * n4 + ocq${k}];
`:"",G=c?`      let sv = select(vec4<f32>(neg_inf), ${_}, in_band4(${u(S)}, ocq${k} * ${z}u));
`:"";return`    if (orow${S} < dims.m) {
${C}${G}      ${ou(t,s,`${l}orow${S} * n4 + ocq${k}`,P)}
    }`}).join(`
`);return`  if (ocq${k} < n4) {${x}
${v}
  }`}).join(`
`);return`${p}${h}
${m}
${b}`}let g=(h,b)=>{let k=`acc${h}_${Math.floor(b/z)}.${ms[b%z]}`,x=i||c?"sv":k,v=i?`      let sv = ${k} + mask[mbase + ocol${Dt(b)}];
`:"",S=c?`      let sv = select(neg_inf, ${k}, in_band(${u(h)}, ocol${Dt(b)}));
`:"";return`    if (ocol${Dt(b)} < dims.n) {
${v}${S}      ${t}[obase + ocol${Dt(b)}] = ${a?`f16(${x})`:x}${o?` + bias[ocol${Dt(b)}]`:""};
    }`},y=ae(e.regM).map(h=>`  if (orow${h} < dims.m) {
    let obase = ${l}orow${h} * dims.n;
${i?`    let mbase = ${u(h)} * dims.n;
`:""}${ae(e.regN).map(b=>g(h,b)).join(`
`)}
  }`).join(`
`);return`${p}  let ocol = wid.x * ${Q(e)}u + lid.x * ${e.regN}u;
${m}
${y}`},m$=(e,t)=>{let{regM:n}=e,r=bo(e),o=d=>`sb[kk * ${Ke(e)}u + lid.x${r===1?"":iu(e)?Dt(d*e.wgX):` * ${r}u${Dt(d)}`}]`,a=ae(r).map(d=>`      let bv${d} = ${t==="f16"?`vec4<f32>(${o(d)})`:o(d)};`).join(`
`),s=d=>t==="f16"?`f32(sa[(lid.y * ${n}u + ${d}u) * ${le}u + kk])`:cu(e)?`sa[kk * ${Y(e)}u + lid.y * ${n}u + ${d}u]`:`sa[(lid.y * ${n}u + ${d}u) * ${le}u + kk]`,i=ae(n).map(d=>ae(r).map(c=>`      acc${d}_${c} = acc${d}_${c} + ${s(d)} * bv${c};`).join(`
`)).join(`
`);return`${a}
${i}`},Lr=(e,t,n,r,o,a,s,i="",d=$o(e),c="f32",l="dims.k")=>{let u=Y(e),p=Ke(e);return`${t}${c==="f16"?`
enable f16;`:""}
struct Dims {
  m: u32,
  n: u32,
  k: u32,
${i}}
@group(0) @binding(0) var<uniform> dims: Dims;
${n}
${r}
// Shared A tile (${u} rows \xD7 K ${le}, scalar storage) and
// shared B tile (K ${le} \xD7 ${p} column quads, column direction grouped into vec4)${c==="f16"?`. The f16 variant halves the shared bytes
// (${su(e,"f32")} B \u2192 ${su(e,"f16")} B / WG) \u2014 the expected gain rests entirely on this one mechanism`:""}
var<workgroup> sa: array<${_g(c)}, ${u*le}>;
var<workgroup> sb: array<${Ag(c)}, ${le*p}>;

@compute @workgroup_size(${e.wgX}, ${e.wgY})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>,
) {
  let tid = lid.y * ${e.wgX}u + lid.x;
${o}
  // The loop condition is uniform (dims is a uniform buffer) \u2014 needed for the inner workgroupBarrier
  // to meet WGSL's uniformity requirement
  let tiles = (${l} + ${le-1}u) / ${le}u;
${d}
  for (var t = 0u; t < tiles; t = t + 1u) {
${a}
    workgroupBarrier();
    // ${e.regM+bo(e)} shared loads (${bo(e)} vec4 of B + ${e.regM} scalars of A) give ${e.regM*e.regN} MACs.
    // The reduction is sequential in ascending k, and the addition order per output element matches
    // the 16\xD716 kernel with 1 output per thread exactly.${c==="f16"?`
    // MUST: widening to f32 happens **once at register load** (${e.regM+bo(e)} times / ${e.regM*e.regN} MACs). Writing
    // f32(av * bv) per MAC would raise the conversions to ${e.regM*e.regN} and also drop the product to f16 precision (rounding 2 of the ADR 0028 sequence).
    // Widening f16 \u2192 f32 is exact, so the values do not differ by a single bit from
    // "the f32 variant with inputs rounded to f16".`:""}
${iu(e)?ae(le).map(f=>`    {
      let kk = ${f}u;
${m$(e,c)}
    }`).join(`
`):`    for (var kk = 0u; kk < ${le}u; kk = kk + 1u) {
${m$(e,c)}
    }`}
    workgroupBarrier();
  }
${s}
}
`},ks=`  row_offset: u32,
  rows_full: u32,
`,S$=`  kv_repeat: u32,
`,dB=`  band: u32,
  neg_inf: u32,
`,cB=e=>e?`
// The band (attrs.band): the four columns col..col+3 of a quad against one query row
fn in_band4(row: u32, col: u32) -> vec4<bool> {
  let cols = vec4<u32>(col) + vec4<u32>(0u, 1u, 2u, 3u);
  let rows = vec4<u32>(row);
  let band = vec4<u32>(dims.band);
  return (rows + band >= cols) & (cols + band >= rows);
}
`:`
// The band (attrs.band): column col is visible to query row row iff |row - col| <= band
fn in_band(row: u32, col: u32) -> bool {
  return row + dims.band >= col && col + dims.band >= row;
}
`,g$=(e,t,n,r)=>{let o=n?"vec4<f32>":"f32";return Lr(e,`// karume ${t} (${t==="bmm"?"a[b,m,k] \xB7 b[b,k,n]":"a[m,k] \xB7 b[k,n]"}, f32${r===void 0?"":`, row window ${r}`}, ${pr(e)}${n?" + vec4":""})`,`@group(0) @binding(1) var<storage, read> a: array<${o}>;
@group(0) @binding(2) var<storage, read> b: array<${o}>;
@group(0) @binding(3) var<storage, read_write> c: array<${o}>;`,"",`${du(n)}${t==="bmm"?Rg(t,n,r):""}${bs(e,t,n)}
${Pg(e,n)}`,`${ws(e,"a",n)}
${$$(e,"b",t,n)}`,ba(e,"c",t,n,!1),r===void 0?"":ks)},lB=(e,t,n="f32",r="f32",o=!1,a=!1,s=!1,i=!1)=>{let d=n==="f16";if(ha("attention_qk",r,t,d),o&&i)throw new $("attention_qk: the band and the additive mask are never set together (one mechanism per node)");let c=t?"vec4<f32>":"f32";return Lr(e,`// karume attention_qk (S[b,m,n] = (q\xB7scale)[b,m,d] \xB7 (k\xB7scale)[b,n,d]\u1D40${o?" + mask[m,n]":""}${i?", \u2212inf where |m \u2212 n| > band":""}, f32${d?", f16 tile compute, S also f16":""}${_o(r)}${a?", GQA (k is mapped to the kv-head by integer division)":""}${s?", row window a":""}, ${pr(e)}${t?" + vec4":""})`,`@group(0) @binding(1) var<storage, read> q: array<${c}>;
@group(0) @binding(2) var<storage, read> k: array<${c}>;
@group(0) @binding(3) var<storage, read_write> s: array<${Ao(r,t?Ag(n):_g(n))}>;${o?`
// Additive mask [1,1,M,N] (broadcast to every batch of B\xB7H \u2014 no batch base in the index)
@group(0) @binding(${xg}) var<storage, read> mask: array<${c}>;`:""}`,`${nu("s",r)}${i?cB(t):""}`,`${du(t)}${Rg("attention_qk",t,s?"a":void 0,a)}${bs(e,"attention_qk",t)}
${sB(e)}`,`${ws(e,"q",t,l=>`${l} * dims.scale`,n)}
${iB(e,t,n)}`,ba(e,"s","attention_qk",t,!1,d,r,o,s,i),`  scale: f32,
${a?S$:""}${s?ks:""}${i?dB:""}`,$o(e),n)},uB=(e,t,n="f32",r="f32",o=!1,a=!1)=>{let s=n==="f16";ha("attention_pv",r,t,s);let i=(d,c)=>`exp(${s?`f32(${d})`:d} - row_max${c}) * row_inv${c}`;return Lr(e,`// karume attention_pv (O[b,m,d] = P[b,m,n] \xB7 v[b,n,d], P = exp(S \u2212 m)\xB7inv not materialised, f32${s?", f16 tile compute, S is f16":""}${_o(r)}${o?", GQA (v is mapped to the kv-head by integer division)":""}${a?", row window c":""}, ${pr(e)}${t?" + vec4":""})`,`@group(0) @binding(1) var<storage, read> s: array<${Ao(r,t?Ag(n):_g(n))}>;
@group(0) @binding(2) var<storage, read> v: array<${t?"vec4<f32>":"f32"}>;
@group(0) @binding(3) var<storage, read> stats: array<f32>;
@group(0) @binding(4) var<storage, read_write> o: array<${t?"vec4<f32>":"f32"}>;`,tu("s",r),`${du(t)}${Rg("attention_pv",t,a?"c":void 0,o)}${bs(e,"attention_pv",t)}
${v$(e)}
${Pg(e,t)}`,`${ws(e,"s",t,i,n,r)}
${$$(e,"v","attention_pv",t,n)}`,ba(e,"o","attention_pv",t,!1),`${o?S$:""}${a?ks:""}`,$o(e),n)},pB=e=>`
// The 2 sources of K (the same split as score_slot / score_ins of \u2460). Row starts are already folded
// per column, so this is only the choice of binding
fn k_read(from_slot: bool, index: u32) -> f32 {
  if (from_slot) {
    return ${xo("slot_k","index",e)};
  }
  return ins_k[index];
}
`,fB=e=>{let t=Tr(e),n=Ke(e),r=ae(jn(e)).map(a=>a===0?`  let wc0 = tid / ${Ze}u;
  let wq = tid % ${Ze}u;
  let wcol0 = wid.x * ${Q(e)}u + wc0;
  let wsq0 = wc0 / ${z}u;
  let wsl0 = wc0 % ${z}u;
  let sb_base0 = (wq * ${z}u) * ${n}u + wsq0;`:`  let wc${a} = wc0 + ${a*t}u;
  let wcol${a} = wcol0 + ${a*t}u;
  let wsq${a} = wc${a} / ${z}u;
  let wsl${a} = wc${a} % ${z}u;
  let sb_base${a} = (wq * ${z}u) * ${n}u + wsq${a};`).join(`
`),o=ae(jn(e)).map(a=>`  let kcol${a} = base_col + wcol${a};
  let kpast${a} = kcol${a} < past;
  var krow_base${a} = 0u;
  if (kpast${a}) {
    krow_base${a} = (kv_plane * dims.capacity + slot_row(kcol${a})) * dims.k;
  } else {
    krow_base${a} = (kv_plane * dims.chunk_rows + (kcol${a} - past)) * dims.k;
  }`).join(`
`);return`  // K tile assignment (${Q(e)} columns (logical col) \xD7 ${Ze} quads over ${sn(e)} threads in ${jn(e)} rounds).
  // K is read as [row, D] as is and **placed transposed on the shared-memory side** (the same
  // structure as fused attention's k read)
${r}
  // K row start and source per column (invariant in the K tile loop, so folded once here). Same
  // expression as \u2460 \u2014 col < P from the slot (physical row via slot_row, the same expression for
  // read and write), the rest from ins at col \u2212 P
${o}`},mB=e=>{let t=ae(jn(e)).map(n=>`    var wv${n} = vec4<f32>(0.0);
    if (wcol${n} < live) {
      if (wk0 < dims.k) {
        wv${n}.x = k_read(kpast${n}, krow_base${n} + wk0);
      }
      if (wk0 + 1u < dims.k) {
        wv${n}.y = k_read(kpast${n}, krow_base${n} + wk0 + 1u);
      }
      if (wk0 + 2u < dims.k) {
        wv${n}.z = k_read(kpast${n}, krow_base${n} + wk0 + 2u);
      }
      if (wk0 + 3u < dims.k) {
        wv${n}.w = k_read(kpast${n}, krow_base${n} + wk0 + 3u);
      }
    }
    // Half-scale contract (same as \u2460): scale is applied to **both** the q side and the k side
    wv${n} = wv${n} * dims.scale;
${Eg(e,"f32",n)}`).join(`
`);return`    let wk0 = t * ${le}u + wq * ${z}u;
${t}`},gB=e=>{let t=ae(e.regM).map(o=>o===0?`  let orow0 = wid.y * ${Y(e)}u + lid.y * ${e.regM}u;`:`  let orow${o} = orow0 + ${o}u;`).join(`
`),n=(o,a)=>{let s=`acc${o}_${Math.floor(a/z)}.${ms[a%z]}`;return`    if (ocol${Dt(a)} < live) {
      s[obase + ocol${Dt(a)}] = select(neg_inf, ${s}, in_window(base_col + ocol${Dt(a)}, limit));
    }`},r=ae(e.regM).map(o=>`  if (orow${o} < rows_live) {
    let obase = cbase + orow${o} * dims.n;
    let limit = past + dims.row_offset + orow${o};
${ae(e.regN).map(a=>n(o,a)).join(`
`)}
  }`).join(`
`);return`  // Rows up to the **valid rows** (nobody reads S of pad rows \u2014 \u2462 writes 0 and returns).
  // Columns up to live (leaving the leftovers in [live, col_cap) untouched is correct, as in \u2460)
  let rows_live = effective_rows(lengths.query);
  let ocol = wid.x * ${Q(e)}u + lid.x * ${e.regN}u;
${t}
${r}`},hB=(e,t,n,r,o)=>Lr(e,`// karume attention_state_qk (states-shaped S materialisation, f32, shared K row tiles of the GEMM skeleton${t?", sliding window":""}${n?", GQA":""}${o?", bidirectional block":""}, ${pr(e)})
${o?O2:Mt}`,`@group(0) @binding(1) var<storage, read> q: array<f32>;
@group(0) @binding(2) var<storage, read> ins_k: array<f32>;
@group(0) @binding(3) var<storage, read> slot_k: array<${Kt(r)}>;
@group(0) @binding(4) var<storage, read_write> s: array<f32>;
@group(0) @binding(5) var<uniform> lengths: Lengths;`,`
${T2(t,o)}${qn("slot_k",r)}
${pB(r)}`,`  // The logical lengths are uniform (owned by the context), so workgroup-uniform \u2014 the premise for the
  // inner workgroupBarrier to meet WGSL's uniformity requirement
  let past = lengths.past;
  let live = live_columns(past, lengths.query);
  let base_col = column_base(past);
  let neg_inf = bitcast<f32>(dims.neg_inf);
  let z = wid.z;
  let kv_plane = ${gg(n)};
  // A (q) is read from row row_offset of the whole chunk [B\xB7H, M, D], and S is written
  // block-relative from row 0 (the same as \u2460's index (z \xB7 rows_block + local row) \xB7 col_cap + cl)
  let abase = (z * dims.chunk_rows + dims.row_offset) * dims.k;
  let cbase = z * dims.m * dims.n;
${bs(e,"attention_state_qk",!1)}
${fB(e)}`,`${ws(e,"q",!1,a=>`${a} * dims.scale`)}
${mB(e)}`,gB(e),N2),yB=e=>`
// The 2 sources of V (the same split as slot_v / ins_v of \u2462). The fill side builds the row start
// per K tile
fn v_read(from_slot: bool, index: u32) -> f32 {
  if (from_slot) {
    return ${xo("slot_v","index",e)};
  }
  return ins_v[index];
}
`,bB=e=>ae(Ct(e)).map(t=>`    let brow${t} = t * ${le}u + bk${t};
    var bv4_${t} = vec4<f32>(0.0);
    if (brow${t} < live) {
      // V row start of column col (same expression as \u2462). It changes per K tile, so it cannot be
      // folded into the prologue
      let vcol${t} = base_col + brow${t};
      let vpast${t} = vcol${t} < past;
      var vrow_base${t} = 0u;
      if (vpast${t}) {
        vrow_base${t} = (kv_plane * dims.capacity + slot_row(vcol${t})) * dims.n;
      } else {
        vrow_base${t} = (kv_plane * dims.chunk_rows + (vcol${t} - past)) * dims.n;
      }
      if (bcol < dims.n) {
        bv4_${t}.x = v_read(vpast${t}, vrow_base${t} + bcol);
      }
      if (bcol + 1u < dims.n) {
        bv4_${t}.y = v_read(vpast${t}, vrow_base${t} + bcol + 1u);
      }
      if (bcol + 2u < dims.n) {
        bv4_${t}.z = v_read(vpast${t}, vrow_base${t} + bcol + 2u);
      }
      if (bcol + 3u < dims.n) {
        bv4_${t}.w = v_read(vpast${t}, vrow_base${t} + bcol + 3u);
      }
    }
    sb[bk${t} * ${Ke(e)}u + bcq] = bv4_${t};`).join(`
`),wB=e=>{let t=ae(e.regM).map(o=>o===0?`  let orow0 = wid.y * ${Y(e)}u + lid.y * ${e.regM}u;`:`  let orow${o} = orow0 + ${o}u;`).join(`
`),n=(o,a)=>{let s=`acc${o}_${Math.floor(a/z)}.${ms[a%z]}`;return`    if (ocol${Dt(a)} < dims.n) {
      out[obase + ocol${Dt(a)}] = select(0.0, ${s}, live_row${o});
    }`},r=ae(e.regM).map(o=>`  if (orow${o} < dims.m) {
    let obase = cbase + orow${o} * dims.n;
    let live_row${o} = orow${o} < rows_live;
${ae(e.regN).map(a=>n(o,a)).join(`
`)}
  }`).join(`
`);return`  // All rows of rows_block (full-write, as in \u2462). Pad rows get **exactly 0**, not acc
  let ocol = wid.x * ${Q(e)}u + lid.x * ${e.regN}u;
${t}
${r}`},kB=(e,t,n,r)=>Lr(e,`// karume attention_state_pv (states-shaped O = P @ V, P = exp(S \u2212 m)\xB7inv not materialised, f32, shared V row tiles of the GEMM skeleton${t?", sliding window":""}${n?", GQA":""}, ${pr(e)})
${Mt}`,`@group(0) @binding(1) var<storage, read> s: array<f32>;
@group(0) @binding(2) var<storage, read> stats: array<f32>;
@group(0) @binding(3) var<storage, read> ins_v: array<f32>;
@group(0) @binding(4) var<storage, read> slot_v: array<${Kt(r)}>;
@group(0) @binding(5) var<storage, read_write> out: array<f32>;
@group(0) @binding(6) var<uniform> lengths: Lengths;`,`
${I2(t)}${qn("slot_v",r)}
${yB(r)}`,`  // The logical lengths are uniform (owned by the context), so workgroup-uniform \u2014 the premise for the
  // inner workgroupBarrier to meet WGSL's uniformity requirement
  let past = lengths.past;
  let live = live_columns(past, lengths.query);
  let base_col = column_base(past);
  let rows_live = effective_rows(lengths.query);
  let z = wid.z;
  let kv_plane = ${gg(n)};
  // A (S) and the row statistics are block-relative (the same as \u2462's (z \xB7 rows_block + local row) \xB7
  // col_cap), and O is written from row row_offset of the whole chunk [B\xB7H, M, D]
  let abase = z * dims.m * dims.k;
  let cbase = (z * dims.chunk_rows + dims.row_offset) * dims.n;
  let rbase = z * dims.m;
${bs(e,"attention_state_pv",!1)}
${v$(e,"rows_live")}
${Pg(e,!1)}
  // The K loop goes up to the live columns. **A row tile with not a single valid row does not
  // iterate at all** (the counterpart of \u2462's pad rows not scanning live \u2014 work \u221D Q). It derives
  // from wid.y, so it is workgroup-uniform and does not break the uniformity requirement of the
  // inner workgroupBarrier
  let k_live = select(0u, live, wid.y * ${Y(e)}u < rows_live);`,`${ws(e,"s",!1,(o,a)=>`exp(${o} - row_max${a}) * row_inv${a}`,"f32","f32",{rows:"rows_live",k:"live"})}
${bB(e)}`,wB(e),G2,$o(e),"f32","k_live"),$B=(e,t,n,r="f32",o)=>{if(r==="f16"&&t==="i2")throw new $("linear: i2 weight storage \xD7 f16 compute is not supported (i2 runs with f32 compute only)");if(r==="f16"&&t==="i8")throw new $("linear: i8 weight storage \xD7 f16 compute (w8a16) is not implemented \u2014 set linearCompute to 'f32' or 'a8', or keep the weights in f32 / f16 / bf16 storage");if(r==="f16"&&t==="i4")throw new $("linear: i4 weight storage \xD7 f16 compute (w4a16) is not implemented \u2014 set linearCompute to 'f32', or keep the weights in f32 / f16 / bf16 storage");if(t==="i4"!=(o!==void 0))throw new $(`linear: weightGroupShift must be passed together with i4 weight storage (weight=${t} / shift=${o})`);let a=n?"vec4<f32>":"f32";return Lr(e,`// karume linear (x[m,k] \xB7 w\u1D40[k,n] + bias[n], f32${St(t)}${r==="f16"?", f16 tile compute":""}, ${pr(e)}${n?" + vec4":""})`,`@group(0) @binding(1) var<storage, read> x: array<${a}>;
@group(0) @binding(2) var<storage, read> w: array<${cn(t,n)}>;
@group(0) @binding(3) var<storage, read> bias: array<f32>;
@group(0) @binding(4) var<storage, read_write> out: array<${a}>;`,ln("w",t,xt,n),`${du(n)}${bs(e,"linear",n)}
${oB(e,t)}`,`${ws(e,"x",n,void 0,r)}
${aB(e,"w",t,n,r,o)}`,ba(e,"out","linear",n,!0),"",$o(e),r)},vB=`  channels_in: u32,
  height_in: u32,
  width_in: u32,
  width_out: u32,
  kernel_h: u32,
  kernel_w: u32,
  stride_h: u32,
  stride_w: u32,
  padding_h: u32,
  padding_w: u32,
  dilation_h: u32,
  dilation_w: u32,
`,Og=(e,t=!1)=>{let n=`  let bias0 = wid.y * ${Y(e)}u + lid.y * ${e.regM}u;`,r=(a,s)=>`vec4<f32>(bias[${s?`min(bias0${Dt(a)}, dims.m - 1u)`:`bias0${Dt(a)}`}])`;if(!t)return`${n}
${$o(e,a=>r(a,!0))}`;let o=a=>Array.from({length:e.regM},(s,i)=>Array.from({length:bo(e)},(d,c)=>`    acc${i}_${c} = ${r(i,a)};`).join(`
`)).join(`
`);return`${n}
${$o(e)}
  if (wid.y < dims.m / ${Y(e)}u) {
${o(!1)}
  } else {
${o(!0)}
  }`},SB=`
// Xcol[k][n] = x[b, ic, oy\xB7sh \u2212 ph + kh\xB7dh, ox\xB7sw \u2212 pw + kw\xB7dw] (0 out of range).
// xc = b\xB7Cin + ic (the batch is the dispatch's z axis, so the caller adds it)
fn xcol(xc: u32, ky: i32, kx: i32, n: u32) -> f32 {
  let iy = i32((n / dims.width_out) * dims.stride_h) + ky;
  let ix = i32((n % dims.width_out) * dims.stride_w) + kx;
  if (iy < 0 || u32(iy) >= dims.height_in || ix < 0 || u32(ix) >= dims.width_in) {
    return 0.0;
  }
  return x[(xc * dims.height_in + u32(iy)) * dims.width_in + u32(ix)];
}
`,xB=`
// One element of the input row whose first element is x[rb] (0 out of range)
fn xcol_row(rb: u32, ix: i32) -> f32 {
  if (ix < 0 || u32(ix) >= dims.width_in) {
    return 0.0;
  }
  return x[rb + u32(ix)];
}
// The quad shares the output row (the v4 condition): one row check, then one check per column.
// xc = b\xB7Cin + ic (the batch is the dispatch's z axis, so the caller adds it)
fn xcol4(xc: u32, iy: i32, ix0: i32) -> vec4<f32> {
  if (iy < 0 || u32(iy) >= dims.height_in) {
    return vec4<f32>(0.0);
  }
  let rb = (xc * dims.height_in + u32(iy)) * dims.width_in;
  let e0 = xcol_row(rb, ix0);
  let e1 = xcol_row(rb, ix0 + 1);
  let e2 = xcol_row(rb, ix0 + 2);
  let e3 = xcol_row(rb, ix0 + 3);
  return vec4<f32>(e0, e1, e2, e3);
}
`,Bg=(e,t)=>{let n=Tr(e),r=ae(wo(e)).map(o=>o===0?`  let arow0 = wid.y * ${Y(e)}u + ar;${Lt(t,"min(arow0, dims.m - 1u)","  ",gs(0))}
  let arow_base0 = arow0 * dims.k;
  let sa_base0 = ${w$(e)};`:`  let arow${o} = arow0 + ${o*n}u;${Lt(t,`min(arow${o}, dims.m - 1u)`,"  ",gs(o))}
  let arow_base${o} = arow_base0 + ${o*n}u * dims.k;
  let sa_base${o} = sa_base0 + ${k$(e,o*n)}u;`).join(`
`);return`  // A tile assignment (${Y(e)} rows \xD7 ${Ze} quads over ${sn(e)} threads in ${wo(e)} rounds)
  let ar = tid / ${Ze}u;
  let aq = tid % ${Ze}u;
${r}`},Cg=(e,t,n,r,o)=>{let a=d=>n==="i4"?`
      let ags${d} = wscale[arow${d} * (dims.k >> ${o}u) + (ak0 >> ${o}u)];`:"",s=d=>n==="i4"?`ags${d}`:gs(d),i=ae(wo(e)).map(d=>`    var av${d} = vec4<f32>(0.0);
${r?`    if (arow${d} < dims.m && ak0 < dims.k) {${a(d)}
      av${d} = ${vg(t,n,`arow_base${d} + ak0`,s(d))};
    }`:`    if (arow${d} < dims.m) {
      let abase = arow_base${d} + ak0;${a(d)}
      if (ak0 < dims.k) {
        av${d}.x = ${pt(t,n,"abase",s(d))};
      }
      if (ak0 + 1u < dims.k) {
        av${d}.y = ${pt(t,n,"abase + 1u",s(d))};
      }
      if (ak0 + 2u < dims.k) {
        av${d}.z = ${pt(t,n,"abase + 2u",s(d))};
      }
      if (ak0 + 3u < dims.k) {
        av${d}.w = ${pt(t,n,"abase + 3u",s(d))};
      }
    }`}
    sa[sa_base${d}] = av${d}.x;
    sa[sa_base${d} + ${fs(e,1)}u] = av${d}.y;
    sa[sa_base${d} + ${fs(e,2)}u] = av${d}.z;
    sa[sa_base${d} + ${fs(e,3)}u] = av${d}.w;`).join(`
`);return`    // Fill out-of-range entries with 0. They do not contribute to the inner product, so a K
    // remainder gives the same result
    let ak0 = t * ${le}u + aq * ${z}u;
${i}`},_B=(e,t)=>{let n=pa(e),r=Ke(e),o=ae(Ct(e)).slice(1).map(a=>`
  let bk${a} = bk0 + ${a*n}u;`).join("");return`  // The batch is uniform per workgroup
  // (one z index = the output plane [Cout, Hout\xB7Wout] of one batch)
  let xbase = wid.z * dims.channels_in;
  let cbase = wid.z * dims.m * ${t?"n4":"dims.n"};
  // B tile assignment (K ${le} rows \xD7 ${r} column quads over ${sn(e)} threads in ${Ct(e)} rounds)
  let bk0 = tid / ${r}u;
  let bcq = tid % ${r}u;
  ${t?`let bc4 = wid.x * ${r}u + bcq;`:`let bcol = wid.x * ${Q(e)}u + bcq * ${z}u;`}${o}
  // Invariant in the K tile loop (the step for splitting flat k into (ic, kh, kw))
  let khw = dims.kernel_h * dims.kernel_w;${hs(e,t)?`
  // The quad's column origin, invariant in the K tile loop
  let n0q = bc4 * ${z}u;
  let oy_q = i32((n0q / dims.width_out) * dims.stride_h);
  let ox_q = i32((n0q % dims.width_out) * dims.stride_w);
  // One K tile advances flat k by ${le}: the step as mixed-radix digits (ic, kh, kw)
  let step_ic = ${le}u / khw;
  let step_r = ${le}u % khw;
  let step_kh = step_r / dims.kernel_w;
  let step_kw = step_r % dims.kernel_w;
  // Each slot's (ic, kh, kw) at K tile 0 \u2014 the divisions the original form does every tile
${ae(Ct(e)).map(a=>`  var c_ic${a} = bk${a} / khw;
  var c_kh${a} = (bk${a} % khw) / dims.kernel_w;
  var c_kw${a} = (bk${a} % khw) % dims.kernel_w;`).join(`
`)}`:""}`},Sg=(e,t=!1)=>t?`      let ic = c_ic${e};
      let ky = i32(c_kh${e} * dims.dilation_h) - i32(dims.padding_h);
      let kx = i32(c_kw${e} * dims.dilation_w) - i32(dims.padding_w);`:`      let ic = brow${e} / khw;
      let kr = brow${e} % khw;
      let ky = i32((kr / dims.kernel_w) * dims.dilation_h) - i32(dims.padding_h);
      let kx = i32((kr % dims.kernel_w) * dims.dilation_w) - i32(dims.padding_w);`,AB=e=>`    c_kw${e} = c_kw${e} + step_kw;
    if (c_kw${e} >= dims.kernel_w) { c_kw${e} = c_kw${e} - dims.kernel_w; c_kh${e} = c_kh${e} + 1u; }
    c_kh${e} = c_kh${e} + step_kh;
    if (c_kh${e} >= dims.kernel_h) { c_kh${e} = c_kh${e} - dims.kernel_h; c_ic${e} = c_ic${e} + 1u; }
    c_ic${e} = c_ic${e} + step_ic;`,RB=(e,t)=>ae(Ct(e)).map(n=>`    let brow${n} = t * ${le}u + bk${n};
    var bv4_${n} = vec4<f32>(0.0);
${hs(e,t)?`    if (brow${n} < dims.k && bc4 < n4) {
${Sg(n,!0)}
      let xc = xbase + ic;
      // The 4 columns of the quad are contiguous ox in the same output row (the v4 condition), so x
      // can be read contiguously too
      let iy = oy_q + ky;
      let ix0 = ox_q + kx;
      if (iy >= 0 && u32(iy) < dims.height_in && ix0 >= 0 && u32(ix0) + 3u < dims.width_in) {
        let base = (xc * dims.height_in + u32(iy)) * dims.width_in + u32(ix0);
        bv4_${n} = vec4<f32>(x[base], x[base + 1u], x[base + 2u], x[base + 3u]);
      } else {
        // Only image edges and the padding area come here (0 out of range \u2014 the MUST of xcol)
        bv4_${n} = xcol4(xc, iy, ix0);
      }
    }`:t?`    if (brow${n} < dims.k && bc4 < n4) {
${Sg(n)}
      let xc = xbase + ic;
      // The 4 columns of the quad are contiguous ox in the same output row (the v4 condition), so x
      // can be read contiguously too
      let n0 = bc4 * ${z}u;
      let iy = i32((n0 / dims.width_out) * dims.stride_h) + ky;
      let ix0 = i32((n0 % dims.width_out) * dims.stride_w) + kx;
      if (iy >= 0 && u32(iy) < dims.height_in && ix0 >= 0 && u32(ix0) + 3u < dims.width_in) {
        let base = (xc * dims.height_in + u32(iy)) * dims.width_in + u32(ix0);
        bv4_${n} = vec4<f32>(x[base], x[base + 1u], x[base + 2u], x[base + 3u]);
      } else {
        // Only image edges and the padding area come here (0 out of range \u2014 the MUST of xcol)
        bv4_${n} = vec4<f32>(
          xcol(xc, ky, kx, n0),
          xcol(xc, ky, kx, n0 + 1u),
          xcol(xc, ky, kx, n0 + 2u),
          xcol(xc, ky, kx, n0 + 3u),
        );
      }
    }`:`    if (brow${n} < dims.k) {
${Sg(n)}
      let xc = xbase + ic;
      if (bcol < dims.n) {
        bv4_${n}.x = xcol(xc, ky, kx, bcol);
      }
      if (bcol + 1u < dims.n) {
        bv4_${n}.y = xcol(xc, ky, kx, bcol + 1u);
      }
      if (bcol + 2u < dims.n) {
        bv4_${n}.z = xcol(xc, ky, kx, bcol + 2u);
      }
      if (bcol + 3u < dims.n) {
        bv4_${n}.w = xcol(xc, ky, kx, bcol + 3u);
      }
    }`}
    sb[bk${n} * ${Ke(e)}u + bcq] = bv4_${n};${hs(e,t)?`
${AB(n)}`:""}`).join(`
`),PB=(e,t,n)=>Lr(e,`// karume conv2d (x[B,Cin,H,W] * W[Cout,Cin,Kh,Kw] + b[Cout], f32${St(t)}, implicit GEMM ${pr(e)}${n?" + vec4":""})`,`@group(0) @binding(1) var<storage, read> x: array<f32>;
@group(0) @binding(2) var<storage, read> w: array<${cn(t,n)}>;
@group(0) @binding(3) var<storage, read> bias: array<f32>;
@group(0) @binding(4) var<storage, read_write> out: array<${n?"vec4<f32>":"f32"}>;`,`${ln("w",t,xt,n)}${hs(e,n)?xB:SB}`,`${n?`  let n4 = dims.n / ${z}u;
`:""}${Bg(e,t)}
${_B(e,n)}`,`${Cg(e,"w",t,n)}
${RB(e,n)}`,ba(e,"out","conv2d",n,!1),vB,Og(e)),EB=`  channels_in: u32,
  length_in: u32,
  kernel: u32,
  stride: u32,
  padding: u32,
  dilation: u32,
`,OB=`
// Xcol[k][n] = x[b, ic, n\xB7stride \u2212 padding + k\xB7dilation] (0 out of range).
// kt = k\xB7dilation \u2212 padding is invariant within the K tile, so the caller folds it and passes it in.
// xc = b\xB7Cin + ic (the batch is the dispatch's z axis, so the caller adds it)
fn xcol(xc: u32, kt: i32, n: u32) -> f32 {
  let ix = i32(n * dims.stride) + kt;
  if (ix < 0 || u32(ix) >= dims.length_in) {
    return 0.0;
  }
  return x[xc * dims.length_in + u32(ix)];
}
`,BB=(e,t)=>{let n=pa(e),r=Ke(e),o=ae(Ct(e)).slice(1).map(a=>`
  let bk${a} = bk0 + ${a*n}u;`).join("");return`  // The batch is uniform per workgroup (one z index = the output plane [Cout, Lout] of one batch)
  let xbase = wid.z * dims.channels_in;
  let cbase = wid.z * dims.m * ${t?"n4":"dims.n"};
  // B tile assignment (K ${le} rows \xD7 ${r} column quads over ${sn(e)} threads in ${Ct(e)} rounds)
  let bk0 = tid / ${r}u;
  let bcq = tid % ${r}u;
  ${t?`let bc4 = wid.x * ${r}u + bcq;`:`let bcol = wid.x * ${Q(e)}u + bcq * ${z}u;`}${o}`},h$=e=>`      let ic = brow${e} / dims.kernel;
      let kt = i32((brow${e} % dims.kernel) * dims.dilation) - i32(dims.padding);`,CB=(e,t)=>ae(Ct(e)).map(n=>`    let brow${n} = t * ${le}u + bk${n};
    var bv4_${n} = vec4<f32>(0.0);
${t?`    if (brow${n} < dims.k && bc4 < n4) {
${h$(n)}
      let xc = xbase + ic;
      // The 4 columns of the quad are contiguous ox (the v4 condition stride == 1), so x can be
      // read contiguously too
      let n0 = bc4 * ${z}u;
      let ix0 = i32(n0 * dims.stride) + kt;
      if (ix0 >= 0 && u32(ix0) + 3u < dims.length_in) {
        let base = xc * dims.length_in + u32(ix0);
        bv4_${n} = vec4<f32>(x[base], x[base + 1u], x[base + 2u], x[base + 3u]);
      } else {
        // Only sequence edges and the padding area come here (0 out of range \u2014 the MUST of xcol)
        bv4_${n} = vec4<f32>(
          xcol(xc, kt, n0),
          xcol(xc, kt, n0 + 1u),
          xcol(xc, kt, n0 + 2u),
          xcol(xc, kt, n0 + 3u),
        );
      }
    }`:`    if (brow${n} < dims.k) {
${h$(n)}
      let xc = xbase + ic;
      if (bcol < dims.n) {
        bv4_${n}.x = xcol(xc, kt, bcol);
      }
      if (bcol + 1u < dims.n) {
        bv4_${n}.y = xcol(xc, kt, bcol + 1u);
      }
      if (bcol + 2u < dims.n) {
        bv4_${n}.z = xcol(xc, kt, bcol + 2u);
      }
      if (bcol + 3u < dims.n) {
        bv4_${n}.w = xcol(xc, kt, bcol + 3u);
      }
    }`}
    sb[bk${n} * ${Ke(e)}u + bcq] = bv4_${n};`).join(`
`),TB=(e,t,n,r)=>Lr(e,`// karume conv1d (x[B,Cin,L] * W[Cout,Cin,K] + b[Cout], f32${St(t)}, implicit GEMM ${pr(e)}${n?" + vec4":""})`,`@group(0) @binding(1) var<storage, read> x: array<f32>;
@group(0) @binding(2) var<storage, read> w: array<${cn(t,n)}>;
@group(0) @binding(3) var<storage, read> bias: array<f32>;
@group(0) @binding(4) var<storage, read_write> out: array<${n?"vec4<f32>":"f32"}>;`,`${ln("w",t,xt,n)}${OB}`,`${n?`  let n4 = dims.n / ${z}u;
`:""}${Bg(e,t)}
${BB(e,n)}`,`${Cg(e,"w",t,n,r)}
${CB(e,n)}`,ba(e,"out","conv1d",n,!1),EB,Og(e,t==="f32"&&n&&Y(e)===64)),Tg=`  channels_in: u32,
  time_in: u32,
  height_in: u32,
  width_in: u32,
  height_out: u32,
  width_out: u32,
  kernel_t: u32,
  kernel_h: u32,
  kernel_w: u32,
  stride_t: u32,
  stride_h: u32,
  stride_w: u32,
  padding_t: u32,
  padding_h: u32,
  padding_w: u32,
  dilation_t: u32,
  dilation_h: u32,
  dilation_w: u32,
`,IB=`
// Xcol[k][n] = x[ic, ot\xB7st \u2212 pt + kt\xB7dt, oy\xB7sh \u2212 ph + kh\xB7dh, ox\xB7sw \u2212 pw + kw\xB7dw] (0 out of range).
// n = (ot\xB7Hout + oy)\xB7Wout + ox. Unbatched, so there is no batch base
fn xcol(ic: u32, kt: i32, ky: i32, kx: i32, n: u32) -> f32 {
  let plane = dims.height_out * dims.width_out;
  let pixel = n % plane;
  let it = i32((n / plane) * dims.stride_t) + kt;
  let iy = i32((pixel / dims.width_out) * dims.stride_h) + ky;
  let ix = i32((pixel % dims.width_out) * dims.stride_w) + kx;
  if (it < 0 || u32(it) >= dims.time_in || iy < 0 || u32(iy) >= dims.height_in ||
      ix < 0 || u32(ix) >= dims.width_in) {
    return 0.0;
  }
  return x[((ic * dims.time_in + u32(it)) * dims.height_in + u32(iy)) * dims.width_in + u32(ix)];
}
`,NB=(e,t)=>{let n=pa(e),r=Ke(e),o=ae(Ct(e)).slice(1).map(a=>`
  let bk${a} = bk0 + ${a*n}u;`).join("");return`  // B tile assignment (K ${le} rows \xD7 ${r} column quads over ${sn(e)} threads in ${Ct(e)} rounds)
  let bk0 = tid / ${r}u;
  let bcq = tid % ${r}u;
  ${t?`let bc4 = wid.x * ${r}u + bcq;`:`let bcol = wid.x * ${Q(e)}u + bcq * ${z}u;`}${o}
  // Invariant in the K tile loop (the step for splitting flat k into (ic, kt, kh, kw)${t?" and the step for splitting the first n of a quad into (ot, pixel)":""})
  let khw = dims.kernel_h * dims.kernel_w;
  let kthw = dims.kernel_t * khw;${t?`
  let hw_out = dims.height_out * dims.width_out;`:""}`},y$=e=>`      let ic = brow${e} / kthw;
      let kr = brow${e} % kthw;
      let kt = i32((kr / khw) * dims.dilation_t) - i32(dims.padding_t);
      let ks = kr % khw;
      let ky = i32((ks / dims.kernel_w) * dims.dilation_h) - i32(dims.padding_h);
      let kx = i32((ks % dims.kernel_w) * dims.dilation_w) - i32(dims.padding_w);`,GB=(e,t)=>ae(Ct(e)).map(n=>`    let brow${n} = t * ${le}u + bk${n};
    var bv4_${n} = vec4<f32>(0.0);
${t?`    if (brow${n} < dims.k && bc4 < n4) {
${y$(n)}
      // The 4 columns of the quad are contiguous ox in the same frame and output row (the v4
      // condition), so x can be read contiguously too
      let n0 = bc4 * ${z}u;
      let pixel0 = n0 % hw_out;
      let it = i32((n0 / hw_out) * dims.stride_t) + kt;
      let iy = i32((pixel0 / dims.width_out) * dims.stride_h) + ky;
      let ix0 = i32((pixel0 % dims.width_out) * dims.stride_w) + kx;
      if (it >= 0 && u32(it) < dims.time_in && iy >= 0 && u32(iy) < dims.height_in &&
          ix0 >= 0 && u32(ix0) + 3u < dims.width_in) {
        let base = ((ic * dims.time_in + u32(it)) * dims.height_in + u32(iy)) * dims.width_in +
          u32(ix0);
        bv4_${n} = vec4<f32>(x[base], x[base + 1u], x[base + 2u], x[base + 3u]);
      } else {
        // Only time edges, image edges and the padding area come here (0 out of range \u2014 the MUST of
        // xcol)
        bv4_${n} = vec4<f32>(
          xcol(ic, kt, ky, kx, n0),
          xcol(ic, kt, ky, kx, n0 + 1u),
          xcol(ic, kt, ky, kx, n0 + 2u),
          xcol(ic, kt, ky, kx, n0 + 3u),
        );
      }
    }`:`    if (brow${n} < dims.k) {
${y$(n)}
      if (bcol < dims.n) {
        bv4_${n}.x = xcol(ic, kt, ky, kx, bcol);
      }
      if (bcol + 1u < dims.n) {
        bv4_${n}.y = xcol(ic, kt, ky, kx, bcol + 1u);
      }
      if (bcol + 2u < dims.n) {
        bv4_${n}.z = xcol(ic, kt, ky, kx, bcol + 2u);
      }
      if (bcol + 3u < dims.n) {
        bv4_${n}.w = xcol(ic, kt, ky, kx, bcol + 3u);
      }
    }`}
    sb[bk${n} * ${Ke(e)}u + bcq] = bv4_${n};`).join(`
`),MB=(e,t,n)=>Lr(e,`// karume conv3d (x[Cin,T,H,W] * W[Cout,Cin,Kt,Kh,Kw] + b[Cout], f32${St(t)}, implicit GEMM ${pr(e)}${n?" + vec4":""})`,`@group(0) @binding(1) var<storage, read> x: array<f32>;
@group(0) @binding(2) var<storage, read> w: array<${cn(t,n)}>;
@group(0) @binding(3) var<storage, read> bias: array<f32>;
@group(0) @binding(4) var<storage, read_write> out: array<${n?"vec4<f32>":"f32"}>;`,`${ln("w",t,xt,n)}${IB}`,`${n?`  let n4 = dims.n / ${z}u;
`:""}${Bg(e,t)}
${NB(e,n)}`,`${Cg(e,"w",t,n)}
${GB(e,n)}`,ba(e,"out","conv3d",n,!1),Tg,Og(e)),LB=e=>{switch(e.op){case"conv1d":case"conv3d":return Ht(e.mTile);case"conv2d":return e.geometry??Ht(e.mTile);case"attention_qk":case"attention_pv":return e.geometry??ko();case"attention_state_qk":case"attention_state_pv":return zn(e.rows);default:return e.geometry??b$(e.rows)}},DB=new Set(["linear","matmul","bmm","conv2d"]),Cn=(e,t,n="f32")=>DB.has(e)&&t&&n==="f32",hs=(e,t)=>t&&e.decode==="counter",FB=(e,t)=>{if(e.form===void 0)return e;let n="v4"in t&&t.v4,r="compute"in t?t.compute:void 0;if(Cn(t.op,n,r))return e;let{form:o,...a}=e;return a},ft=e=>{let t=LB(e);cs(t,e.op);let n=FB(t,e);if(n.decode!==void 0&&e.op!=="conv2d")throw new $(`${e.op}: the geometry's decode field is conv2d's alone`);switch(e.op){case"linear":return $B(n,e.weight,e.v4,e.compute,e.weightGroupShift);case"conv1d":if(e.weight==="i2")throw new $("conv1d: i2 weight storage is not supported (the only i2 execution paths are linear / embedding)");if(e.weight==="i4"!=(e.weightGroupShift!==void 0))throw new $(`conv1d igemm: weightGroupShift must be passed together with i4 weight storage (weight=${e.weight} / shift=${e.weightGroupShift})`);return TB(n,e.weight,e.v4,e.weightGroupShift);case"conv2d":if(e.weight==="i2")throw new $("conv2d: i2 weight storage is not supported (the only i2 execution paths are linear / embedding)");if(e.weight==="i4"||e.weightGroupShift!==void 0)throw new $("conv2d: i4 weight storage is not implemented \u2014 the only i4 execution paths are linear / embedding / conv1d(groups==1)");return PB(n,e.weight,e.v4);case"conv3d":if(e.weight==="i2")throw new $("conv3d: i2 weight storage is not supported (the only i2 execution paths are linear / embedding)");if(e.weight==="i4"||e.weightGroupShift!==void 0)throw new $("conv3d: i4 weight storage is not implemented \u2014 the only i4 execution paths are linear / embedding / conv1d(groups==1)");return MB(n,e.weight,e.v4);case"attention_qk":return lB(n,e.v4,e.compute,e.score,e.mask,e.gqa,e.rowWindow,e.band);case"attention_state_qk":return hB(n,e.sliding,e.gqa,e.storage,e.bidirectional===!0);case"attention_state_pv":return kB(n,e.sliding,e.gqa,e.storage);case"attention_pv":return uB(n,e.v4,e.compute,e.score,e.gqa,e.rowWindow);case"bmm":return g$(n,e.op,e.v4,e.rowWindow);default:return g$(n,e.op,e.v4)}},x$=(e,t,n,r="f32",o=!1)=>{if(En("attention_state_qk (tiled)",e,r),o&&!e)throw new Error("attention_state_qk (tiled): a bidirectional block needs a sliding slot");return ft({op:"attention_state_qk",sliding:e,gqa:t,rows:n,storage:r,bidirectional:o})},_$=(e,t,n,r="f32")=>(En("attention_state_pv (tiled)",e,r),ft({op:"attention_state_pv",sliding:e,gqa:t,rows:n,storage:r}));var N=4,pe=e=>e.regM*e.wgY,de=e=>e.regN*e.wgX,Tn=e=>e.wgX*e.wgY,ge=e=>e.tileK/N,st=e=>Tn(e)/ge(e),Yt=e=>pe(e)/st(e),Qt=e=>de(e)/st(e),A$=4,R$=e=>$t(ge(e)*pe(e)*A$)+$t(ge(e)*de(e)*A$),yr=(e,t)=>{let{regM:n,regN:r,wgX:o,wgY:a,tileK:s}=e;for(let[u,p]of[["regM",n],["regN",r],["wgX",o],["wgY",a],["tileK",s]])if(!Number.isSafeInteger(p)||p<1)throw new $(`${t}: geometry ${u} must be a positive integer (${p})`);if(r%N!==0)throw new $(`${t}: regN must be a multiple of ${N} (acc is bundled as vec4, ${r})`);if(s%N!==0)throw new $(`${t}: tileK must be a multiple of ${N} (four i8 packed per word, ${s})`);let i=Tn(e),d=ge(e);if(i%d!==0)throw new $(`${t}: thread count ${i} is not divisible by the K pack count ${d} (the fill assignment cannot be built)`);let c=st(e);if(pe(e)%c!==0||de(e)%c!==0)throw new $(`${t}: tile edges ${pe(e)}x${de(e)} are not divisible by the fill stride ${c}`);let l=e.skeleton;if(l!==void 0){if(l!=="vec4")throw new $(`${t}: geometry skeleton must be "vec4" or absent (${JSON.stringify(l)})`);if(d%N!==0)throw new $(`${t}: the vec4 skeleton needs tileK to be a multiple of ${N*N} (${s})`);if(i%(d/N)!==0)throw new $(`${t}: thread count ${i} is not divisible by the K quad count ${d/N} (the vec4 fill assignment cannot be built)`)}},P$=(e,t,n)=>{if(t%e.tileK!==0)throw new $(`${n}: group_size ${t} is not a multiple of the K tile ${e.tileK} (a K tile that crosses a group boundary mixes scales)`)},wa=(e,t)=>`tile${pe(e)}x${de(e)}r${e.regM}x${e.regN}w${e.wgX}x${e.wgY}k${e.tileK}${e.skeleton===void 0?"":"s"}${t?"v4":""}`,WB={regM:8,regN:8,wgX:8,wgY:16,tileK:16},UB={regM:8,regN:8,wgX:16,wgY:8,tileK:16},Ft=e=>e==="attention_pv"?UB:WB,ka=e=>{let t=e.regN/N;return Array.from({length:e.regM},(n,r)=>Array.from({length:t},(o,a)=>`  var acc${r}_${a} = vec4<i32>(0);`).join(`
`)).join(`
`)},Po=e=>{let{regM:t,regN:n}=e,r=n/N,o=ge(e),a=d=>d===0?"":` + ${d}u`,s=Array.from({length:n},(d,c)=>`      let b${c} = sb[bcol${a(c)}];`).join(`
`),i=Array.from({length:t},(d,c)=>{let l=Array.from({length:r},(u,p)=>{let f=Array.from({length:N},(m,g)=>`idot(a${c}, b${p*N+g})`).join(", ");return`      acc${c}_${p} = acc${c}_${p} + vec4<i32>(${f});`}).join(`
`);return`      let a${c} = sa[arow_at${a(c)}];
${l}`}).join(`
`);return e.skeleton==="vec4"?Array.from({length:o},(d,c)=>`    {
      let bcol = ${c*de(e)}u + lid.x * ${n}u;
${s}
      let arow_at = ${c*pe(e)}u + lid.y * ${t}u;
${i}
    }`).join(`
`):`    // ${n+t} shared loads (${n} words of B + ${t} words of A) give ${t*n} integer inner products = ${t*n*N} MACs.
    // The reduction is exact i32 addition, so it **does not depend on order** (unlike the f32
    // skeleton, the addition order is not part of the numeric contract)
    for (var p = 0u; p < ${o}u; p = p + 1u) {
      let bcol = p * ${de(e)}u + lid.x * ${n}u;
${s}
      let arow_at = p * ${pe(e)}u + lid.y * ${t}u;
${i}
    }`},$a=e=>`tile ${pe(e)}x${de(e)} / ${e.regM}x${e.regN} per thread / wg ${e.wgX}x${e.wgY} / K ${e.tileK}${e.skeleton===void 0?"":" / vec4 skeleton"}`,Ki=e=>ge(e)/N,Vi=e=>Tn(e)/Ki(e),lu=(e,t)=>Math.ceil(t/Vi(e)),Hi=(e,t)=>Array.from({length:lu(e,t)},(n,r)=>r*Vi(e)),E$=(e,t,n)=>(n+1)*Vi(e)>t,jB=["x","y","z","w"],Ig=(e,t,n)=>{let r=Ki(e);return`  let ${n.quad} = tid % ${r}u;
  let ${n.row} = tid / ${r}u;
  let ${n.at} = ${n.quad} * ${N*t}u + ${n.row};`},Ng=(e,t,n,r,o)=>{let a=n*Vi(e),s=d=>d===0?"":` + ${d}u`,i=jB.map((d,c)=>`${o}${r.tile}[${r.at}${s(a+c*t)}] = ${r.value}.${d};`).join(`
`);return E$(e,t,n)?`${o}if (${r.row} + ${a}u < ${t}u) {
${i.replace(/^/gm,"  ")}
${o}}`:i},Gg=(e,t,n,r)=>E$(e,t,n)?` && ${r} + ${n*Vi(e)}u < ${t}u`:"";var O$={id:"apple-metal-3",match:{vendor:"apple",architecture:"metal-3",description:"Apple M2"},gemmRows:[{maxRows:16,geometry:{regM:1,regN:4,wgX:4,wgY:16}},{maxRows:32,geometry:{regM:2,regN:4,wgX:8,wgY:16}},{maxRows:64,geometry:{regM:4,regN:4,wgX:8,wgY:16}},{maxRows:128,geometry:{regM:4,regN:4,wgX:8,wgY:16}},{maxRows:256,geometry:{regM:4,regN:4,wgX:8,wgY:16}},{maxRows:512,geometry:{regM:4,regN:4,wgX:8,wgY:16}},{maxRows:Number.POSITIVE_INFINITY,geometry:{regM:8,regN:4,wgX:8,wgY:16}}],attention:{qk:{regM:8,regN:4,wgX:8,wgY:16},pv:{regM:4,regN:8,wgX:8,wgY:16}},conv2d:{rows64:{regM:8,regN:4,wgX:16,wgY:16},rows32:{regM:8,regN:4,wgX:16,wgY:16}},i8a8:{linear:[{maxRows:256,geometry:{regM:8,regN:8,wgX:8,wgY:16,tileK:16}},{maxRows:512,geometry:{regM:8,regN:8,wgX:8,wgY:16,tileK:16}},{maxRows:Number.POSITIVE_INFINITY,geometry:{regM:4,regN:8,wgX:8,wgY:16,tileK:16}}],attentionQk:{regM:4,regN:8,wgX:8,wgY:8,tileK:16},attentionPv:{regM:4,regN:8,wgX:16,wgY:4,tileK:16},conv3d:{regM:8,regN:8,wgX:8,wgY:16,tileK:16}},linearGemv:{sequential:{variant:{cols:32,unroll:4},shapes:[{storage:"bf16",n:8960,k:1536,variant:{cols:128,unroll:16}},{storage:"bf16",n:2048,k:1536,variant:{cols:256,unroll:8}},{storage:"bf16",n:256,k:1536,variant:{cols:16,unroll:16}},{storage:"bf16",n:1536,k:2048,variant:{cols:16,unroll:8}},{storage:"bf16",n:6144,k:1536,variant:{cols:128,unroll:16}},{storage:"bf16",n:1536,k:6144,variant:{cols:256,unroll:8}},{storage:"bf16",n:1536,k:256,variant:{cols:64,unroll:2}},{storage:"bf16",n:4096,k:1536,variant:{cols:128,unroll:16}},{storage:"bf16",n:512,k:1536,variant:{cols:128,unroll:8}},{storage:"bf16",n:1536,k:4096,variant:{cols:256,unroll:8}},{storage:"bf16",n:12288,k:1536,variant:{cols:16,unroll:8}},{storage:"bf16",n:1536,k:12288,variant:{cols:128,unroll:8}},{storage:"bf16",n:10752,k:2560,variant:{cols:16,unroll:8}},{storage:"bf16",n:2048,k:2560,variant:{cols:16,unroll:8}},{storage:"bf16",n:512,k:2560,variant:{cols:128,unroll:8}},{storage:"bf16",n:256,k:2560,variant:{cols:128,unroll:8}},{storage:"bf16",n:2560,k:2048,variant:{cols:128,unroll:8}},{storage:"bf16",n:2560,k:10240,variant:{cols:128,unroll:16}},{storage:"bf16",n:2560,k:256,variant:{cols:32,unroll:2}},{storage:"bf16",n:4096,k:2560,variant:{cols:128,unroll:16}},{storage:"bf16",n:1024,k:2560,variant:{cols:256,unroll:8}},{storage:"bf16",n:2560,k:4096,variant:{cols:128,unroll:16}},{storage:"i4",n:8960,k:1536,variant:{cols:128,unroll:4}},{storage:"i4",n:2048,k:1536,variant:{cols:256,unroll:4}},{storage:"i4",n:256,k:1536,variant:{cols:128,unroll:4}},{storage:"i4",n:1536,k:6144,variant:{cols:128,unroll:4}},{storage:"i4",n:1536,k:256,variant:{cols:256,unroll:4}},{storage:"i4",n:512,k:1536,variant:{cols:128,unroll:4}},{storage:"i4",n:1536,k:4096,variant:{cols:128,unroll:4}},{storage:"i4",n:12288,k:1536,variant:{cols:256,unroll:4}},{storage:"i4",n:1536,k:12288,variant:{cols:128,unroll:4}},{storage:"i4",n:262144,k:1536,variant:{cols:128,unroll:4}},{storage:"i4",n:256,k:3072,variant:{cols:128,unroll:4}},{storage:"i4",n:1024,k:256,variant:{cols:128,unroll:4}},{storage:"i4",n:256,k:1024,variant:{cols:128,unroll:4}},{storage:"i4",n:2048,k:256,variant:{cols:256,unroll:4}},{storage:"i4",n:256,k:2048,variant:{cols:128,unroll:4}},{storage:"i4",n:262144,k:256,variant:{cols:128,unroll:4}},{storage:"i8",n:256,k:3072,variant:{cols:128,unroll:4}},{storage:"i8",n:1024,k:256,variant:{cols:128,unroll:4}},{storage:"i8",n:256,k:1024,variant:{cols:128,unroll:4}},{storage:"i8",n:2048,k:256,variant:{cols:256,unroll:4}},{storage:"i8",n:256,k:2048,variant:{cols:128,unroll:4}},{storage:"i8",n:256,k:1536,variant:{cols:128,unroll:4}},{storage:"i8",n:1536,k:256,variant:{cols:128,unroll:4}},{storage:"i4",n:10752,k:2560,variant:{cols:128,unroll:4}},{storage:"i4",n:2048,k:2560,variant:{cols:256,unroll:4}},{storage:"i4",n:512,k:2560,variant:{cols:128,unroll:4}},{storage:"i4",n:256,k:2560,variant:{cols:128,unroll:4}},{storage:"i4",n:2560,k:2048,variant:{cols:128,unroll:4}},{storage:"i4",n:10240,k:2560,variant:{cols:256,unroll:4}},{storage:"i4",n:2560,k:10240,variant:{cols:128,unroll:4}},{storage:"i4",n:2560,k:256,variant:{cols:128,unroll:4}},{storage:"i4",n:4096,k:2560,variant:{cols:128,unroll:4}},{storage:"i4",n:1024,k:2560,variant:{cols:128,unroll:4}},{storage:"i4",n:2560,k:4096,variant:{cols:128,unroll:4}},{storage:"i8",n:262144,k:2560,variant:{cols:128,unroll:4}},{storage:"i4",n:262144,k:2560,variant:{cols:128,unroll:8}},{storage:"i4",n:256,k:5120,variant:{cols:128,unroll:4}},{storage:"i8",n:256,k:2560,variant:{cols:128,unroll:4}},{storage:"i8",n:2560,k:256,variant:{cols:128,unroll:4}},{storage:"i4",n:15360,k:3840,variant:{cols:128,unroll:4}},{storage:"i4",n:8192,k:3840,variant:{cols:128,unroll:4}},{storage:"i4",n:4096,k:3840,variant:{cols:128,unroll:4}},{storage:"i4",n:2048,k:3840,variant:{cols:256,unroll:4}},{storage:"i4",n:512,k:3840,variant:{cols:128,unroll:4}},{storage:"i4",n:3840,k:4096,variant:{cols:256,unroll:4}},{storage:"i4",n:3840,k:8192,variant:{cols:256,unroll:4}},{storage:"i4",n:3840,k:15360,variant:{cols:256,unroll:4}},{storage:"i4",n:262144,k:3840,variant:{cols:128,unroll:8}},{storage:"i4",n:1024,k:7680,variant:{cols:128,unroll:4}},{storage:"i4",n:4096,k:1024,variant:{cols:128,unroll:4}},{storage:"i4",n:1024,k:4096,variant:{cols:128,unroll:4}},{storage:"i4",n:8192,k:1024,variant:{cols:128,unroll:4}},{storage:"i4",n:1024,k:8192,variant:{cols:128,unroll:4}},{storage:"i4",n:3840,k:1024,variant:{cols:128,unroll:4}},{storage:"i4",n:262144,k:1024,variant:{cols:128,unroll:4}},{storage:"i4",n:8192,k:2816,variant:{cols:256,unroll:4}},{storage:"i4",n:4096,k:2816,variant:{cols:128,unroll:4}},{storage:"i4",n:2048,k:2816,variant:{cols:256,unroll:4}},{storage:"i4",n:2112,k:2816,variant:{cols:256,unroll:4}},{storage:"i4",n:1024,k:2816,variant:{cols:128,unroll:4}},{storage:"i4",n:128,k:2816,variant:{cols:128,unroll:4}},{storage:"i4",n:2816,k:4096,variant:{cols:128,unroll:4}},{storage:"i4",n:2816,k:8192,variant:{cols:128,unroll:4}},{storage:"i4",n:2816,k:2112,variant:{cols:128,unroll:4}},{storage:"i4",n:262144,k:2816,variant:{cols:128,unroll:8}},{storage:"i4",n:6144,k:1536,variant:{cols:128,unroll:4}},{storage:"i4",n:4096,k:1536,variant:{cols:128,unroll:4}},{storage:"i8",n:262144,k:1536,variant:{cols:128,unroll:4}},{storage:"i8",n:262144,k:256,variant:{cols:128,unroll:4}},{storage:"i2",n:12288,k:1536,variant:{cols:128,unroll:4}}]},rowsThreadTarget:16384,parallelShapes:[{storage:"i4",n:8960,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:2048,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:256,k:1536,group:32,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i4",n:1536,k:2048,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:6144,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:1536,k:6144,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:1536,k:256,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:4096,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:512,k:1536,group:32,lanes:8,packedActivations:!1,rowBlock:4},{storage:"i4",n:1536,k:4096,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:12288,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:1536,k:12288,group:32,lanes:16,packedActivations:!1,rowBlock:2},{storage:"i8",n:262144,k:1536,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i4",n:2048,k:1536,group:512,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:256,k:1536,group:512,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i4",n:1536,k:2048,group:2048,lanes:32,packedActivations:!0},{storage:"i4",n:6144,k:1536,group:512,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:1536,k:6144,group:2048,lanes:32,packedActivations:!0},{storage:"i8",n:256,k:1536,lanes:16,packedActivations:!1,rowBlock:8},{storage:"i8",n:1536,k:256,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:4096,k:1536,group:512,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:512,k:1536,group:512,lanes:8,packedActivations:!1,rowBlock:4},{storage:"i4",n:1536,k:4096,group:4096,lanes:32,packedActivations:!0},{storage:"i2",n:12288,k:1536,lanes:2,packedActivations:!1,rowBlock:2},{storage:"i2",n:1536,k:12288,lanes:32,packedActivations:!0},{storage:"i4",n:10752,k:2560,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:2048,k:2560,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:512,k:2560,group:32,lanes:8,packedActivations:!1,rowBlock:4},{storage:"i4",n:256,k:2560,group:32,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i4",n:2560,k:2048,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:10240,k:2560,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:2560,k:10240,group:32,lanes:8,packedActivations:!1,rowBlock:2},{storage:"i4",n:2560,k:256,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:4096,k:2560,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:1024,k:2560,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:2560,k:4096,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i8",n:262144,k:2560,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i4",n:2048,k:2560,group:512,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:512,k:2560,group:512,lanes:8,packedActivations:!1,rowBlock:4},{storage:"i4",n:2560,k:2048,group:2048,lanes:32,packedActivations:!0},{storage:"i4",n:10240,k:2560,group:512,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:2560,k:10240,group:2048,lanes:32,packedActivations:!0},{storage:"i8",n:256,k:2560,lanes:16,packedActivations:!1,rowBlock:8},{storage:"i8",n:2560,k:256,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:4096,k:2560,group:512,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:1024,k:2560,group:512,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:2560,k:4096,group:4096,lanes:32,packedActivations:!0},{storage:"i4",n:256,k:3072,group:32,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i4",n:256,k:1024,group:32,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i4",n:15360,k:3840,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:8192,k:3840,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:4096,k:3840,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:2048,k:3840,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:512,k:3840,group:32,lanes:8,packedActivations:!1,rowBlock:4},{storage:"i4",n:3840,k:4096,group:32,lanes:8,packedActivations:!1,rowBlock:2},{storage:"i4",n:3840,k:8192,group:32,lanes:8,packedActivations:!1,rowBlock:2},{storage:"i4",n:3840,k:15360,group:32,lanes:8,packedActivations:!1,rowBlock:2},{storage:"i4",n:262144,k:3840,group:32,lanes:16,packedActivations:!1,rowBlock:2},{storage:"i4",n:1024,k:7680,group:32,lanes:16,packedActivations:!1,rowBlock:2},{storage:"i4",n:1024,k:4096,group:32,lanes:8,packedActivations:!1,rowBlock:2},{storage:"i4",n:1024,k:8192,group:32,lanes:16,packedActivations:!1,rowBlock:2},{storage:"i4",n:8192,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:4096,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:2048,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:2112,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:1024,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:128,k:2816,group:32,lanes:32,packedActivations:!1,rowBlock:2},{storage:"i4",n:2816,k:4096,group:32,lanes:8,packedActivations:!1,rowBlock:2},{storage:"i4",n:2816,k:8192,group:32,lanes:8,packedActivations:!1,rowBlock:2},{storage:"i4",n:2816,k:2112,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:262144,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"bf16",n:2048,k:1536,lanes:16,packedActivations:!1},{storage:"bf16",n:256,k:1536,lanes:16,packedActivations:!1},{storage:"bf16",n:6144,k:1536,lanes:8,packedActivations:!1},{storage:"bf16",n:1536,k:6144,lanes:16,packedActivations:!1},{storage:"bf16",n:1536,k:256,lanes:4,packedActivations:!1},{storage:"bf16",n:4096,k:1536,lanes:8,packedActivations:!1},{storage:"bf16",n:512,k:1536,lanes:8,packedActivations:!1},{storage:"bf16",n:1536,k:4096,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"bf16",n:1536,k:12288,lanes:16,packedActivations:!1},{storage:"bf16",n:2048,k:2560,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"bf16",n:512,k:2560,lanes:32,packedActivations:!1},{storage:"bf16",n:256,k:2560,lanes:16,packedActivations:!1},{storage:"bf16",n:2560,k:2048,lanes:8,packedActivations:!1},{storage:"bf16",n:2560,k:10240,lanes:16,packedActivations:!1},{storage:"bf16",n:4096,k:2560,lanes:8,packedActivations:!1},{storage:"bf16",n:1024,k:2560,lanes:16,packedActivations:!1},{storage:"bf16",n:2560,k:4096,lanes:16,packedActivations:!1},{storage:"i4",n:1024,k:256,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:2048,k:256,group:32,lanes:2,packedActivations:!1,rowBlock:4},{storage:"i4",n:256,k:2048,group:32,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i8",n:256,k:3072,lanes:16,packedActivations:!1,rowBlock:8},{storage:"i8",n:1024,k:256,lanes:4,packedActivations:!1,rowBlock:8},{storage:"i8",n:256,k:1024,lanes:16,packedActivations:!1,rowBlock:8},{storage:"i8",n:2048,k:256,lanes:2,packedActivations:!1,rowBlock:8},{storage:"i8",n:256,k:2048,lanes:16,packedActivations:!1,rowBlock:8},{storage:"i4",n:256,k:5120,group:32,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i4",n:4096,k:1024,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:3840,k:1024,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"bf16",n:8960,k:1536,lanes:8,packedActivations:!1},{storage:"bf16",n:2560,k:256,lanes:4,packedActivations:!1}]},provenance:{adapter:{vendor:"apple",architecture:"metal-3",device:"0x0000",description:"Apple M2"},families:{gemm:{sweep:"outputs/bench-browser/geometry-sweep-browser-2026-09-27T16-28-00.787Z.json, outputs/bench-browser/geometry-sweep-browser-2026-09-27T18-31-46.471Z.json, outputs/bench-browser/geometry-sweep-browser-2026-09-29T13-08-11.329Z.json, outputs/bench-browser/geometry-sweep-browser-2026-09-29T21-04-14.586Z.json, outputs/bench-browser/geometry-sweep-browser-2026-10-01T12-28-47.052Z.json",sha256:"921e89ba70b34ef68ec21c153c2a2c313c80bbbc98d53da720942c2919ead034, f464ca82eb61f4c8fd60efa06365815eb25cec5e1f8ed905cccd242cadacfc2a, 38d97dac5f04a7e80fb6591ab437da7dd2b3cee66b0d03e40cd1475c0f398550, d9e5e7814370c741562819474f5e0837012d05f233869688d28bb91902ac8621, 11fed6a888c91d5e5217a8cd1205dbd46b5ffa2c639dcf2f2af9d17be962eefd",date:"2026-09-27T16:28:00.787Z, 2026-09-27T18:31:46.471Z, 2026-09-29T13:08:11.329Z, 2026-09-29T21:04:14.586Z, 2026-10-01T12:28:47.052Z",candidateSet:"quick, full, full, full, full",userAgent:["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36","Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36"],kernels:"fbc7d11de06482c4",caseSet:"e6ddd45226ab2155"},attention:{sweep:"outputs/bench-browser/geometry-sweep-browser-2026-09-27T16-28-00.787Z.json, outputs/bench-browser/geometry-sweep-browser-2026-09-27T18-31-46.471Z.json, outputs/bench-browser/geometry-sweep-browser-2026-09-29T21-04-14.586Z.json, outputs/bench-browser/geometry-sweep-browser-2026-10-01T12-28-47.052Z.json",sha256:"921e89ba70b34ef68ec21c153c2a2c313c80bbbc98d53da720942c2919ead034, f464ca82eb61f4c8fd60efa06365815eb25cec5e1f8ed905cccd242cadacfc2a, d9e5e7814370c741562819474f5e0837012d05f233869688d28bb91902ac8621, 11fed6a888c91d5e5217a8cd1205dbd46b5ffa2c639dcf2f2af9d17be962eefd",date:"2026-09-27T16:28:00.787Z, 2026-09-27T18:31:46.471Z, 2026-09-29T21:04:14.586Z, 2026-10-01T12:28:47.052Z",candidateSet:"quick, full, full, full",userAgent:["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36","Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36"],kernels:"7c23ff15792d67ec",caseSet:"9ee211cf69674928"},conv2d:{sweep:"outputs/bench-browser/geometry-sweep-browser-2026-09-27T16-28-00.787Z.json, outputs/bench-browser/geometry-sweep-browser-2026-09-27T18-31-46.471Z.json, outputs/bench-browser/geometry-sweep-browser-2026-09-29T21-04-14.586Z.json, outputs/bench-browser/geometry-sweep-browser-2026-10-01T12-28-47.052Z.json",sha256:"921e89ba70b34ef68ec21c153c2a2c313c80bbbc98d53da720942c2919ead034, f464ca82eb61f4c8fd60efa06365815eb25cec5e1f8ed905cccd242cadacfc2a, d9e5e7814370c741562819474f5e0837012d05f233869688d28bb91902ac8621, 11fed6a888c91d5e5217a8cd1205dbd46b5ffa2c639dcf2f2af9d17be962eefd",date:"2026-09-27T16:28:00.787Z, 2026-09-27T18:31:46.471Z, 2026-09-29T21:04:14.586Z, 2026-10-01T12:28:47.052Z",candidateSet:"quick, full, full, full",userAgent:["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36","Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36"],kernels:"1e1bddcc0638175e",caseSet:"02186e45558e4151"},"i8a8-linear":{sweep:"outputs/bench-browser/geometry-sweep-browser-2026-09-27T16-28-00.787Z.json, outputs/bench-browser/geometry-sweep-browser-2026-09-29T21-04-14.586Z.json, outputs/bench-browser/geometry-sweep-browser-2026-10-01T12-28-47.052Z.json",sha256:"921e89ba70b34ef68ec21c153c2a2c313c80bbbc98d53da720942c2919ead034, d9e5e7814370c741562819474f5e0837012d05f233869688d28bb91902ac8621, 11fed6a888c91d5e5217a8cd1205dbd46b5ffa2c639dcf2f2af9d17be962eefd",date:"2026-09-27T16:28:00.787Z, 2026-09-29T21:04:14.586Z, 2026-10-01T12:28:47.052Z",candidateSet:"quick, full, full",userAgent:["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36","Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36"],kernels:"9cc5917c8287af47",caseSet:"3d32dc6f10559af2"},"i8a8-attention":{sweep:"outputs/bench-browser/geometry-sweep-browser-2026-09-27T16-28-00.787Z.json, outputs/bench-browser/geometry-sweep-browser-2026-09-29T21-04-14.586Z.json, outputs/bench-browser/geometry-sweep-browser-2026-10-01T12-28-47.052Z.json",sha256:"921e89ba70b34ef68ec21c153c2a2c313c80bbbc98d53da720942c2919ead034, d9e5e7814370c741562819474f5e0837012d05f233869688d28bb91902ac8621, 11fed6a888c91d5e5217a8cd1205dbd46b5ffa2c639dcf2f2af9d17be962eefd",date:"2026-09-27T16:28:00.787Z, 2026-09-29T21:04:14.586Z, 2026-10-01T12:28:47.052Z",candidateSet:"quick, full, full",userAgent:["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36","Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36"],kernels:"5544095375968b39",caseSet:"8ab1a86b13087640"}}}};var B$={id:"nvidia-ampere",match:{vendor:"nvidia",architecture:"ampere"},gemmRows:[{maxRows:16,geometry:{regM:1,regN:4,wgX:4,wgY:16}},{maxRows:32,geometry:{regM:1,regN:4,wgX:4,wgY:16}},{maxRows:64,geometry:{regM:1,regN:4,wgX:4,wgY:16}},{maxRows:128,geometry:{regM:4,regN:4,wgX:8,wgY:16}},{maxRows:256,geometry:{regM:4,regN:4,wgX:16,wgY:16}},{maxRows:512,geometry:{regM:4,regN:4,wgX:8,wgY:16}},{maxRows:Number.POSITIVE_INFINITY,geometry:{regM:8,regN:8,wgX:16,wgY:16}}],attention:{qk:{regM:8,regN:8,wgX:16,wgY:16},pv:{regM:4,regN:4,wgX:16,wgY:16}},conv2d:{rows64:{regM:8,regN:8,wgX:16,wgY:8},rows32:{regM:8,regN:8,wgX:16,wgY:4}},i8a8:{linear:[{maxRows:256,geometry:{regM:8,regN:4,wgX:8,wgY:4,tileK:64,skeleton:"vec4"}},{maxRows:512,geometry:{regM:8,regN:4,wgX:16,wgY:8,tileK:64,skeleton:"vec4"}},{maxRows:Number.POSITIVE_INFINITY,geometry:{regM:16,regN:4,wgX:16,wgY:8,tileK:64,skeleton:"vec4"}}],attentionQk:{regM:8,regN:4,wgX:16,wgY:8,tileK:16},attentionPv:{regM:8,regN:8,wgX:16,wgY:8,tileK:16},conv3d:{regM:8,regN:4,wgX:16,wgY:8,tileK:16}},linearGemv:{sequential:{variant:{cols:32,unroll:4},shapes:[{storage:"bf16",n:8960,k:1536,variant:{cols:16,unroll:8}},{storage:"bf16",n:2048,k:1536,variant:{cols:16,unroll:16}},{storage:"bf16",n:256,k:1536,variant:{cols:16,unroll:16}},{storage:"bf16",n:1536,k:2048,variant:{cols:16,unroll:8}},{storage:"bf16",n:6144,k:1536,variant:{cols:16,unroll:8}},{storage:"bf16",n:1536,k:6144,variant:{cols:16,unroll:16}},{storage:"bf16",n:1536,k:256,variant:{cols:32,unroll:16}},{storage:"bf16",n:4096,k:1536,variant:{cols:16,unroll:8}},{storage:"bf16",n:512,k:1536,variant:{cols:16,unroll:16}},{storage:"bf16",n:1536,k:4096,variant:{cols:16,unroll:16}},{storage:"bf16",n:12288,k:1536,variant:{cols:16,unroll:8}},{storage:"bf16",n:1536,k:12288,variant:{cols:16,unroll:16}},{storage:"bf16",n:10752,k:2560,variant:{cols:16,unroll:8}},{storage:"bf16",n:2048,k:2560,variant:{cols:16,unroll:8}},{storage:"bf16",n:512,k:2560,variant:{cols:16,unroll:16}},{storage:"bf16",n:256,k:2560,variant:{cols:16,unroll:16}},{storage:"bf16",n:2560,k:2048,variant:{cols:16,unroll:8}},{storage:"bf16",n:2560,k:10240,variant:{cols:16,unroll:8}},{storage:"bf16",n:2560,k:256,variant:{cols:16,unroll:16}},{storage:"bf16",n:4096,k:2560,variant:{cols:16,unroll:8}},{storage:"bf16",n:1024,k:2560,variant:{cols:16,unroll:16}},{storage:"bf16",n:2560,k:4096,variant:{cols:16,unroll:8}},{storage:"i4",n:256,k:1536,variant:{cols:32,unroll:16}},{storage:"i4",n:1536,k:6144,variant:{cols:16,unroll:16}},{storage:"i4",n:1536,k:4096,variant:{cols:16,unroll:16}},{storage:"i4",n:12288,k:1536,variant:{cols:32,unroll:16}},{storage:"i4",n:1536,k:12288,variant:{cols:32,unroll:16}},{storage:"i8",n:262144,k:1536,variant:{cols:16,unroll:4}},{storage:"i4",n:262144,k:1536,variant:{cols:16,unroll:1}},{storage:"i4",n:256,k:3072,variant:{cols:16,unroll:16}},{storage:"i4",n:256,k:1024,variant:{cols:16,unroll:16}},{storage:"i4",n:256,k:2048,variant:{cols:16,unroll:16}},{storage:"i8",n:256,k:3072,variant:{cols:16,unroll:16}},{storage:"i8",n:1024,k:256,variant:{cols:32,unroll:16}},{storage:"i8",n:256,k:1024,variant:{cols:16,unroll:16}},{storage:"i8",n:2048,k:256,variant:{cols:32,unroll:16}},{storage:"i8",n:256,k:2048,variant:{cols:16,unroll:16}},{storage:"i8",n:256,k:1536,variant:{cols:16,unroll:16}},{storage:"i8",n:1536,k:256,variant:{cols:32,unroll:16}},{storage:"i4",n:2048,k:2560,variant:{cols:16,unroll:16}},{storage:"i4",n:256,k:2560,variant:{cols:16,unroll:16}},{storage:"i4",n:2560,k:2048,variant:{cols:16,unroll:16}},{storage:"i4",n:2560,k:10240,variant:{cols:32,unroll:16}},{storage:"i4",n:1024,k:2560,variant:{cols:16,unroll:16}},{storage:"i8",n:262144,k:2560,variant:{cols:16,unroll:4}},{storage:"i4",n:262144,k:2560,variant:{cols:16,unroll:2}},{storage:"i4",n:256,k:5120,variant:{cols:16,unroll:16}},{storage:"i8",n:256,k:2560,variant:{cols:16,unroll:16}},{storage:"i8",n:2560,k:256,variant:{cols:16,unroll:16}},{storage:"i4",n:4096,k:3840,variant:{cols:32,unroll:16}},{storage:"i4",n:2048,k:3840,variant:{cols:16,unroll:16}},{storage:"i4",n:512,k:3840,variant:{cols:16,unroll:16}},{storage:"i4",n:3840,k:4096,variant:{cols:32,unroll:16}},{storage:"i4",n:3840,k:8192,variant:{cols:32,unroll:16}},{storage:"i4",n:262144,k:3840,variant:{cols:16,unroll:2}},{storage:"i4",n:1024,k:7680,variant:{cols:16,unroll:16}},{storage:"i4",n:4096,k:1024,variant:{cols:16,unroll:16}},{storage:"i4",n:1024,k:4096,variant:{cols:16,unroll:16}},{storage:"i4",n:8192,k:1024,variant:{cols:32,unroll:16}},{storage:"i4",n:1024,k:8192,variant:{cols:16,unroll:16}},{storage:"i4",n:3840,k:1024,variant:{cols:32,unroll:16}},{storage:"i4",n:262144,k:1024,variant:{cols:16,unroll:8}},{storage:"i4",n:2048,k:2816,variant:{cols:16,unroll:16}},{storage:"i4",n:2112,k:2816,variant:{cols:16,unroll:16}},{storage:"i4",n:1024,k:2816,variant:{cols:16,unroll:16}},{storage:"i4",n:128,k:2816,variant:{cols:16,unroll:16}},{storage:"i4",n:2816,k:4096,variant:{cols:32,unroll:16}},{storage:"i4",n:2816,k:8192,variant:{cols:32,unroll:16}},{storage:"i4",n:2816,k:2112,variant:{cols:16,unroll:16}},{storage:"i4",n:262144,k:2816,variant:{cols:16,unroll:1}},{storage:"bf16",n:262144,k:1536,variant:{cols:16,unroll:4}},{storage:"bf16",n:10240,k:2560,variant:{cols:32,unroll:8}}]},rowsThreadTarget:16384,parallelShapes:[{storage:"i4",n:8960,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:2048,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:256,k:1536,group:32,lanes:32,packedActivations:!1,rowBlock:2},{storage:"i4",n:1536,k:2048,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:6144,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:1536,k:6144,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:1536,k:256,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:4096,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:512,k:1536,group:32,lanes:32,packedActivations:!1,rowBlock:2},{storage:"i4",n:1536,k:4096,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:12288,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:1536,k:12288,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i8",n:262144,k:1536,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i4",n:2048,k:1536,group:512,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i4",n:256,k:1536,group:512,lanes:32,packedActivations:!1,rowBlock:2},{storage:"i4",n:1536,k:2048,group:2048,lanes:32,packedActivations:!0},{storage:"i4",n:6144,k:1536,group:512,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i4",n:1536,k:6144,group:2048,lanes:32,packedActivations:!0},{storage:"i8",n:256,k:1536,lanes:32,packedActivations:!1},{storage:"i8",n:1536,k:256,lanes:4,packedActivations:!1},{storage:"i4",n:4096,k:1536,group:512,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i4",n:512,k:1536,group:512,lanes:32,packedActivations:!1,rowBlock:2},{storage:"i4",n:1536,k:4096,group:4096,lanes:32,packedActivations:!0},{storage:"i2",n:12288,k:1536,lanes:4,packedActivations:!1,stagedActivations:!0,rowBlock:8},{storage:"i2",n:1536,k:12288,lanes:32,packedActivations:!0},{storage:"i4",n:10752,k:2560,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:2048,k:2560,group:32,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i4",n:512,k:2560,group:32,lanes:32,packedActivations:!1,rowBlock:2},{storage:"i4",n:256,k:2560,group:32,lanes:32,packedActivations:!1,rowBlock:2},{storage:"i4",n:2560,k:2048,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:10240,k:2560,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:2560,k:10240,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:2560,k:256,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:4096,k:2560,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:1024,k:2560,group:32,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:2560,k:4096,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i8",n:262144,k:2560,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i4",n:2048,k:2560,group:512,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i4",n:512,k:2560,group:512,lanes:32,packedActivations:!1,rowBlock:2},{storage:"i4",n:2560,k:2048,group:2048,lanes:32,packedActivations:!0},{storage:"i4",n:10240,k:2560,group:512,lanes:8,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i4",n:2560,k:10240,group:2048,lanes:32,packedActivations:!0},{storage:"i8",n:256,k:2560,lanes:32,packedActivations:!1},{storage:"i8",n:2560,k:256,lanes:4,packedActivations:!1},{storage:"i4",n:4096,k:2560,group:512,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i4",n:1024,k:2560,group:512,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:2560,k:4096,group:4096,lanes:32,packedActivations:!0},{storage:"i4",n:256,k:3072,group:32,lanes:32,packedActivations:!1,rowBlock:2},{storage:"i4",n:256,k:1024,group:32,lanes:32,packedActivations:!1,rowBlock:2},{storage:"i4",n:15360,k:3840,group:32,lanes:8,packedActivations:!1,stagedActivations:!0,rowBlock:8},{storage:"i4",n:8192,k:3840,group:32,lanes:4,packedActivations:!1},{storage:"i4",n:4096,k:3840,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:2048,k:3840,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:512,k:3840,group:32,lanes:32,packedActivations:!1,rowBlock:2},{storage:"i4",n:3840,k:4096,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:3840,k:8192,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:3840,k:15360,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:262144,k:3840,group:32,lanes:8,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i4",n:1024,k:7680,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:1024,k:4096,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:1024,k:8192,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:8192,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:4096,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:2048,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:2112,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:1024,k:2816,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:128,k:2816,group:32,lanes:32,packedActivations:!1,rowBlock:2},{storage:"i4",n:2816,k:4096,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:2816,k:8192,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:2816,k:2112,group:32,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i4",n:262144,k:2816,group:32,lanes:8,packedActivations:!1,stagedActivations:!0,rowBlock:8},{storage:"bf16",n:2048,k:1536,lanes:16,packedActivations:!1},{storage:"bf16",n:256,k:1536,lanes:32,packedActivations:!1},{storage:"bf16",n:6144,k:1536,lanes:8,packedActivations:!1},{storage:"bf16",n:1536,k:6144,lanes:16,packedActivations:!1},{storage:"bf16",n:1536,k:256,lanes:8,packedActivations:!1},{storage:"bf16",n:4096,k:1536,lanes:8,packedActivations:!1},{storage:"bf16",n:512,k:1536,lanes:32,packedActivations:!1},{storage:"bf16",n:1536,k:4096,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"bf16",n:1536,k:12288,lanes:16,packedActivations:!1},{storage:"bf16",n:2048,k:2560,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"bf16",n:512,k:2560,lanes:32,packedActivations:!1},{storage:"bf16",n:256,k:2560,lanes:32,packedActivations:!1},{storage:"bf16",n:2560,k:2048,lanes:8,packedActivations:!1},{storage:"bf16",n:2560,k:10240,lanes:16,packedActivations:!1},{storage:"bf16",n:4096,k:2560,lanes:8,packedActivations:!1},{storage:"bf16",n:1024,k:2560,lanes:16,packedActivations:!1},{storage:"bf16",n:2560,k:4096,lanes:16,packedActivations:!1},{storage:"i4",n:2048,k:256,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:256,k:2048,group:32,lanes:32,packedActivations:!1,rowBlock:2},{storage:"i8",n:256,k:3072,lanes:32,packedActivations:!1},{storage:"i8",n:1024,k:256,lanes:4,packedActivations:!1},{storage:"i8",n:256,k:1024,lanes:32,packedActivations:!1},{storage:"i8",n:2048,k:256,lanes:4,packedActivations:!1},{storage:"i8",n:256,k:2048,lanes:32,packedActivations:!1},{storage:"i4",n:256,k:5120,group:32,lanes:32,packedActivations:!1,rowBlock:2},{storage:"i4",n:3840,k:1024,group:32,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"bf16",n:1536,k:2048,lanes:32,packedActivations:!1},{storage:"bf16",n:2560,k:256,lanes:8,packedActivations:!1}]},gemmGrid:{ladder:[{regM:8,regN:8,wgX:16,wgY:16,form:"tas-tb-un"},{regM:4,regN:4,wgX:16,wgY:16},{regM:4,regN:4,wgX:8,wgY:16},{regM:2,regN:4,wgX:8,wgY:16},{regM:1,regN:4,wgX:4,wgY:16}],keepLargest:{minWorkgroups:128,minK:256},minWorkgroups:48,maxPadding:1.5},provenance:{adapter:{vendor:"nvidia",architecture:"ampere",device:"nvidia-geforce-rtx-3080-ti",description:"NVIDIA: 615.78.08 615.78.8.0"},families:{gemm:{sweep:"outputs/diag/wave-b-2026-10-26/v5/geometry-sweep-node-percase-run1-2026-10-26T19-31-37.851Z.json, outputs/diag/wave-b-2026-10-26/v5/geometry-sweep-node-percase-run2-2026-10-26T20-20-58.449Z.json",sha256:"aa978a9021e1cc0aea4f123727e36a039cec161bb55d0c715d7e3e80189f763f, d265e379dc2d7ca5c7036a59d8f2d55b9351465937d743a59574a1ad642c65d8",date:"2026-10-26T19:31:37.851Z, 2026-10-26T20:20:58.449Z",candidateSet:"quick+, quick+",userAgent:["Node.js/24"],kernels:"ca7e78e7f763ea6a",caseSet:"e6ddd45226ab2155"},attention:{sweep:"outputs/diag/wave-b-2026-10-26/v5/geometry-sweep-node-percase-run1-2026-10-26T19-31-37.851Z.json, outputs/diag/wave-b-2026-10-26/v5/geometry-sweep-node-percase-run2-2026-10-26T20-20-58.449Z.json",sha256:"aa978a9021e1cc0aea4f123727e36a039cec161bb55d0c715d7e3e80189f763f, d265e379dc2d7ca5c7036a59d8f2d55b9351465937d743a59574a1ad642c65d8",date:"2026-10-26T19:31:37.851Z, 2026-10-26T20:20:58.449Z",candidateSet:"quick+, quick+",userAgent:["Node.js/24"],kernels:"427da13d86d8f3f7",caseSet:"9ee211cf69674928"},conv2d:{sweep:"outputs/diag/wave-b-2026-10-26/v5/geometry-sweep-node-percase-run1-2026-10-26T19-31-37.851Z.json, outputs/diag/wave-b-2026-10-26/v5/geometry-sweep-node-percase-run2-2026-10-26T20-20-58.449Z.json",sha256:"aa978a9021e1cc0aea4f123727e36a039cec161bb55d0c715d7e3e80189f763f, d265e379dc2d7ca5c7036a59d8f2d55b9351465937d743a59574a1ad642c65d8",date:"2026-10-26T19:31:37.851Z, 2026-10-26T20:20:58.449Z",candidateSet:"quick+, quick+",userAgent:["Node.js/24"],kernels:"e6004bc50ba66635",caseSet:"02186e45558e4151"},"i8a8-linear":{sweep:"outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk00.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk01.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk02.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk03.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk04.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk05.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk06.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk07.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk08.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk09.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk10.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk11.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk12.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk13.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk14.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk15.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk16.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk17.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk18.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk19.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk20.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk21.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk22.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk23.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk24.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk25.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk26.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk27.json, outputs/diag/k85-buckets-2026-11-12/merged/rep1-chunk28.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk00.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk01.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk02.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk03.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk04.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk05.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk06.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk07.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk08.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk09.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk10.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk11.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk12.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk13.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk14.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk15.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk16.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk17.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk18.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk19.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk20.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk21.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk22.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk23.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk24.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk25.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk26.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk27.json, outputs/diag/k85-buckets-2026-11-12/merged/rep2-chunk28.json",sha256:"0329bb33aab749a4e0ce4dc31410c43a29e6555f3409c1e140d7fb1fc689ef23, d37547bee2af0de170337a5d3055fefc0c099ee84c61c11ff97b5e8589daf25f, 21c4d32d4c28e24dd6fe793c63502ce65e4ae63399f79a630e46e4ee09161ac9, 3e0f6e03cc01746ca21130630e428122713d3bb1a3210eef1bb3b859dbe672ba, 327dbd0d37467e919df7f9c67f29f084df54ac7896127f02e46d4d2100f90c94, c3dda389f5817bc33981345a2d145fb29d01f63d8430a0d1d2f0675645d7f9b9, bedd36845b17bb55b940af92f71c03e9ef25d58cf216c8fb93cc3215c6238f3e, 0957c9a30f8762878280cfd630375fc249ce1f59ef606db3a409e23b1967376d, d862d190d365fc8fe715350b39c1950c4943cbc37f6cb579c10d84462c3d67df, 4d35dbe7c5f9d520e67031fa388b9399d5b25ab78c5ed09280e75d0cee871f25, c8faa4655b378a019d4494877171b6f19cddea9f94681f3a2087e7ddeb516bb3, e01484781866705a1b9c4684f783d2135f83294a64f7b6c92ef0cd7d4b1e3b19, d7ebacbeaf55d4d71cd0e1d9a43769c313b9064699ead206963b7c8ff59a608f, 78c20112462dc9b88fbeba6e148a3e2a3cd8f483c55006966bc85a6dd3771532, d8427fdbcf5e3a2bfcd531ff5d25b20320b3c42ede1ec88daad2173c8596dc67, 2e4ecae8a55e1688bb65a6c6c8bfd4597d75eaad041b55091b1cd337b2070362, cc33762f678409cff2c49708e40f40886bbaacbd30c88d8c76d0d1abb34cd5ca, 7c53855ea4137ebf0ae8ecff3f8294da595da865719d170ab7ee10adfb5b29d8, 78bfc9ee01790bbb1ceec01e1a08883b28f1607ba4f85fa9685b59cfd6661318, 7cee21018aa72bfdd447d8be2a4484b0cc13da3877cdd8e198ba3ad75d3720d0, bd41470bee17e9b9b1baf318e94efddca2d0986a272c963063d57e8f974b7699, 63f5ad6727c53da5a74a46df8dabb35cba2fb084565e38cb8ef0e270f387b60f, 2187c03e311268ab7b0192206845d17ff8d95937ccd75292ff7318fb74283b2a, 8d6400cbeedd4bc3435c15df892a895cffe88c7a05799aaa1101e69854725b4a, 954f11d3882c0a28c7aa9e3e71c4f687b0f707d92cda050583c72b2fd61cc828, 63baef9fe699384280a4fb8445f66475005965aac5932af6b38e7f9f46784eee, 89ae2d654e4a8626404d587802b7580e27376eb456a56ff9493fbb865057fd10, b3bd81a935800ef67cf0b43a6b4247c6d392e48bf68894a5b5cef9499b21ed51, 7b842f9c18d5e0958a1a430305339c7c2e3fd5775fbac986affd0d051e6577b9, 6f336d35408a8cf96e1826c9eac70d9b9d8ce0a674e083d1ac6f61798c764c39, 152363090860f00f4c1caf3f1e2216f8f0380c5731d26d4824ad12de19343953, 76fd26809b5aaa5481185f95cdfebd087f255e940f6e515986324d6189bcb2a2, 53d4d8aa77864d7dbb7ef74013806a51242d694cdd06a70062fbe82f0e262a2a, 59dc2fcc29408f5b8ced409700ab52eca170b0119426e1f9724b37908b8d44af, 50e40590ec838283e6ff44ef73c124d20fd34340bfd44c12a339a12d0ab749b5, 0f183b2b5e6b34e70e78e3dc4f2d44f19f9fa24f80d9c6718eff17c69d5faa8b, 4a54ea752118e0dfcba6f7e7ff0169466e692b1195e2a6299d0e09ece94a13e7, bc03ce41e9a4fb28eedddcb4ed9991049fcd7e3c9ddb5b9f1cf970d1d5b4ef11, d0a72b63f0e95c6319e7ee43ccf6d0fe43084e770ae08b24195211f5a0852996, 0ffec9fecaca5edb40a4d56739fac289308f4b9dc110c17ecc367dc4cf270ea9, 0cae1e5e2b32b5c1f86d63487312c1e0677d0d78ffccb376fd36f728d8c8e7fc, 7699d6c2172b26354f3ec069dcdc9f07fde49c3b879866b2cf037e6578bfd18a, 2a28702a04faecafb79386307f0f585d3c2c474e6f45bc9bb0c090d044edc5de, ea69d254b5f5aa794cc4ebcac012022e5ee9acb7357dc535286c9d50fb741853, 1f9d6b3708cce7017a20c8faff39e4a31fe30cfa0f5ce9a50bc50e4d3081fc08, 89f24c9980cf4eeacb3a301d3651f99fe6a52d4429931984de1b336bb01f185f, 1a535a4880f5f922fe17e939684da5132febc2964140fad9947559e8366a40a5, 9e758cabb23aa1b809c2791dec4e290a67391a57ccfb5198606767b029fc4370, 51677686cf19906a5e02612c3b7d463554b49cf6b53ad0c58288ef22e65f5772, 74c68e0ce7e84b9d8600ba4add66610e47825b4e7260355c972c9ce9d78c3b9c, 378d29fad7a6e6ad87c7694b5d008f9edfc64a3c5b164c267ead42af08f3360d, 08e93a743c7f28a7962582081a532d1dc65d037a95aee963f469fc0a5acc93e3, b186145fe83b72e39ca5e7043f45239fd39b6195f30d881db7b8cb26ff672c41, fc31d7f840c3ff4cc601e69d60ef3bc855c8d5f4a67254ff6beefc6b7be15797, f0c0d37c7094ddb8c569c7bd4e7d41f0449710c756123cb55e20e926f4337eea, cbec8948b28d7922eaff803dc94c0318be72a52cae57597e2c72395464860df3, 180f4a42f6561d0df0ba63a14548af306160af5066599f13dec067580bd78356, a73c8067767a11233e756b095140099f175d19aa37824d5f9ccf65791a1417b1",date:"2026-11-12T19:07:45.413Z, 2026-11-12T19:20:16.703Z, 2026-11-12T19:35:33.963Z, 2026-11-12T19:48:16.473Z, 2026-11-12T20:00:36.426Z, 2026-11-12T20:12:57.272Z, 2026-11-12T20:27:46.518Z, 2026-11-12T20:40:22.082Z, 2026-11-12T20:51:50.705Z, 2026-11-12T21:04:50.877Z, 2026-11-12T21:18:30.344Z, 2026-11-12T21:29:43.985Z, 2026-11-12T21:41:35.965Z, 2026-11-12T21:54:25.953Z, 2026-11-12T22:06:13.631Z, 2026-11-12T22:17:12.106Z, 2026-11-12T22:28:09.315Z, 2026-11-12T22:41:30.022Z, 2026-11-12T22:53:05.183Z, 2026-11-12T23:05:59.394Z, 2026-11-12T23:21:02.324Z, 2026-11-12T23:32:39.244Z, 2026-11-12T23:45:54.276Z, 2026-11-12T23:57:26.676Z, 2026-11-13T00:09:59.560Z, 2026-11-13T00:22:12.553Z, 2026-11-13T00:35:35.441Z, 2026-11-13T00:49:26.776Z, 2026-11-13T00:59:38.687Z, 2026-11-13T01:10:44.869Z, 2026-11-13T01:23:12.386Z, 2026-11-13T01:36:36.635Z, 2026-11-13T01:47:36.702Z, 2026-11-13T01:59:50.752Z, 2026-11-13T02:11:17.364Z, 2026-11-13T02:21:54.699Z, 2026-11-13T02:32:39.393Z, 2026-11-13T02:43:08.546Z, 2026-11-13T02:54:15.361Z, 2026-11-13T03:05:31.815Z, 2026-11-13T03:17:55.116Z, 2026-11-13T03:30:26.736Z, 2026-11-13T03:43:21.147Z, 2026-11-13T03:56:13.458Z, 2026-11-13T04:09:14.912Z, 2026-11-13T04:21:24.188Z, 2026-11-13T04:33:27.546Z, 2026-11-13T04:46:57.493Z, 2026-11-13T04:58:25.466Z, 2026-11-13T05:11:54.581Z, 2026-11-13T05:25:18.915Z, 2026-11-13T05:38:55.566Z, 2026-11-13T05:51:50.755Z, 2026-11-13T06:03:39.432Z, 2026-11-13T06:15:29.737Z, 2026-11-13T06:27:12.039Z, 2026-11-13T06:39:08.540Z, 2026-11-13T06:48:24.510Z",candidateSet:"full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full, full",userAgent:["Node.js/24"],kernels:"67d915bfeae0cc15",caseSet:"3d32dc6f10559af2"},"i8a8-attention":{sweep:"outputs/diag/wave-b-2026-10-26/v5/geometry-sweep-node-percase-run1-2026-10-26T19-31-37.851Z.json, outputs/diag/wave-b-2026-10-26/v5/geometry-sweep-node-percase-run2-2026-10-26T20-20-58.449Z.json",sha256:"aa978a9021e1cc0aea4f123727e36a039cec161bb55d0c715d7e3e80189f763f, d265e379dc2d7ca5c7036a59d8f2d55b9351465937d743a59574a1ad642c65d8",date:"2026-10-26T19:31:37.851Z, 2026-10-26T20:20:58.449Z",candidateSet:"quick+, quick+",userAgent:["Node.js/24"],kernels:"d5b184a653a1b381",caseSet:"8ab1a86b13087640"},"i8a8-conv3d":{sweep:"outputs/diag/wave-b-2026-10-26/v5/geometry-sweep-node-percase-run1-2026-10-26T19-31-37.851Z.json, outputs/diag/wave-b-2026-10-26/v5/geometry-sweep-node-percase-run2-2026-10-26T20-20-58.449Z.json",sha256:"aa978a9021e1cc0aea4f123727e36a039cec161bb55d0c715d7e3e80189f763f, d265e379dc2d7ca5c7036a59d8f2d55b9351465937d743a59574a1ad642c65d8",date:"2026-10-26T19:31:37.851Z, 2026-10-26T20:20:58.449Z",candidateSet:"quick+, quick+",userAgent:["Node.js/24"],kernels:"c91b3368411e71d9",caseSet:"27ce9da45b359b14"}}}};var C$={id:"nvidia-blackwell",match:{vendor:"nvidia",architecture:"blackwell"},gemmRows:[{maxRows:16,geometry:{regM:1,regN:4,wgX:4,wgY:16}},{maxRows:32,geometry:{regM:1,regN:4,wgX:4,wgY:16}},{maxRows:64,geometry:{regM:1,regN:4,wgX:4,wgY:16}},{maxRows:128,geometry:{regM:4,regN:4,wgX:8,wgY:16,form:"tas-tb-un"}},{maxRows:256,geometry:{regM:4,regN:4,wgX:16,wgY:16,form:"tb-un"}},{maxRows:512,geometry:{regM:4,regN:4,wgX:16,wgY:16,form:"tas-tb-un"}},{maxRows:Number.POSITIVE_INFINITY,geometry:{regM:8,regN:8,wgX:16,wgY:16,form:"tb-un"}}],attention:{qk:{regM:8,regN:8,wgX:16,wgY:16},pv:{regM:8,regN:8,wgX:16,wgY:16}},conv2d:{rows64:{regM:8,regN:4,wgX:16,wgY:8,form:"tas-tb-un",decode:"counter"},rows32:{regM:4,regN:4,wgX:16,wgY:8,form:"tas-tb-un",decode:"counter"}},i8a8:{linear:[{maxRows:256,geometry:{regM:4,regN:4,wgX:16,wgY:8,tileK:32}},{maxRows:512,geometry:{regM:16,regN:4,wgX:16,wgY:8,tileK:64,skeleton:"vec4"}},{maxRows:Number.POSITIVE_INFINITY,geometry:{regM:16,regN:4,wgX:16,wgY:8,tileK:64,skeleton:"vec4"}}],attentionQk:{regM:8,regN:4,wgX:16,wgY:8,tileK:16},attentionPv:{regM:4,regN:8,wgX:16,wgY:16,tileK:32},conv3d:{regM:8,regN:4,wgX:16,wgY:8,tileK:16}},linearGemv:{sequential:{variant:{cols:32,unroll:4},shapes:[{storage:"bf16",n:8960,k:1536,variant:{cols:16,unroll:8}},{storage:"bf16",n:2048,k:1536,variant:{cols:16,unroll:16}},{storage:"bf16",n:256,k:1536,variant:{cols:16,unroll:16}},{storage:"bf16",n:1536,k:2048,variant:{cols:16,unroll:8}},{storage:"bf16",n:6144,k:1536,variant:{cols:16,unroll:8}},{storage:"bf16",n:1536,k:6144,variant:{cols:16,unroll:16}},{storage:"bf16",n:1536,k:256,variant:{cols:16,unroll:8}},{storage:"bf16",n:4096,k:1536,variant:{cols:16,unroll:16}},{storage:"bf16",n:512,k:1536,variant:{cols:16,unroll:16}},{storage:"bf16",n:1536,k:4096,variant:{cols:16,unroll:16}},{storage:"bf16",n:12288,k:1536,variant:{cols:16,unroll:8}},{storage:"bf16",n:1536,k:12288,variant:{cols:16,unroll:16}},{storage:"bf16",n:10752,k:2560,variant:{cols:16,unroll:8}},{storage:"bf16",n:2048,k:2560,variant:{cols:16,unroll:8}},{storage:"bf16",n:512,k:2560,variant:{cols:16,unroll:16}},{storage:"bf16",n:256,k:2560,variant:{cols:16,unroll:16}},{storage:"bf16",n:2560,k:2048,variant:{cols:16,unroll:8}},{storage:"bf16",n:2560,k:10240,variant:{cols:16,unroll:8}},{storage:"bf16",n:2560,k:256,variant:{cols:16,unroll:16}},{storage:"bf16",n:4096,k:2560,variant:{cols:16,unroll:16}},{storage:"bf16",n:1024,k:2560,variant:{cols:16,unroll:16}},{storage:"bf16",n:2560,k:4096,variant:{cols:16,unroll:8}},{storage:"i4",n:1536,k:2048,variant:{cols:16,unroll:8}},{storage:"i4",n:4096,k:1536,variant:{cols:32,unroll:8}},{storage:"i4",n:512,k:1536,variant:{cols:16,unroll:8}},{storage:"i4",n:1536,k:4096,variant:{cols:16,unroll:8}},{storage:"i4",n:1536,k:12288,variant:{cols:32,unroll:8}},{storage:"i4",n:256,k:3072,variant:{cols:32,unroll:8}},{storage:"i4",n:256,k:2048,variant:{cols:32,unroll:8}},{storage:"i8",n:256,k:3072,variant:{cols:16,unroll:16}},{storage:"i8",n:1024,k:256,variant:{cols:16,unroll:16}},{storage:"i8",n:256,k:1024,variant:{cols:16,unroll:16}},{storage:"i8",n:2048,k:256,variant:{cols:16,unroll:16}},{storage:"i8",n:256,k:2048,variant:{cols:16,unroll:16}},{storage:"i8",n:256,k:1536,variant:{cols:16,unroll:16}},{storage:"i8",n:1536,k:256,variant:{cols:16,unroll:16}},{storage:"i4",n:512,k:2560,variant:{cols:16,unroll:8}},{storage:"i4",n:256,k:2560,variant:{cols:16,unroll:8}},{storage:"i4",n:2560,k:10240,variant:{cols:16,unroll:8}},{storage:"i4",n:4096,k:2560,variant:{cols:32,unroll:8}},{storage:"i4",n:1024,k:2560,variant:{cols:16,unroll:8}},{storage:"i4",n:256,k:5120,variant:{cols:16,unroll:8}},{storage:"i8",n:256,k:2560,variant:{cols:16,unroll:16}},{storage:"i8",n:2560,k:256,variant:{cols:16,unroll:16}},{storage:"i4",n:8192,k:3840,variant:{cols:32,unroll:8}},{storage:"i4",n:4096,k:3840,variant:{cols:32,unroll:8}},{storage:"i4",n:2048,k:3840,variant:{cols:32,unroll:8}},{storage:"i4",n:512,k:3840,variant:{cols:16,unroll:8}},{storage:"i4",n:3840,k:4096,variant:{cols:32,unroll:8}},{storage:"i4",n:3840,k:8192,variant:{cols:32,unroll:8}},{storage:"i4",n:3840,k:15360,variant:{cols:32,unroll:8}},{storage:"i4",n:1024,k:7680,variant:{cols:16,unroll:8}},{storage:"i4",n:1024,k:4096,variant:{cols:16,unroll:8}},{storage:"i4",n:1024,k:8192,variant:{cols:16,unroll:8}},{storage:"i4",n:8192,k:2816,variant:{cols:32,unroll:8}},{storage:"i4",n:4096,k:2816,variant:{cols:32,unroll:8}},{storage:"i4",n:2048,k:2816,variant:{cols:32,unroll:8}},{storage:"i4",n:1024,k:2816,variant:{cols:16,unroll:8}},{storage:"i4",n:128,k:2816,variant:{cols:16,unroll:8}},{storage:"i4",n:2816,k:4096,variant:{cols:16,unroll:8}},{storage:"i4",n:2816,k:8192,variant:{cols:16,unroll:8}},{storage:"i4",n:2816,k:2112,variant:{cols:32,unroll:8}},{storage:"i4",n:262144,k:2816,variant:{cols:32,unroll:16}},{storage:"i4",n:8960,k:1536,variant:{cols:32,unroll:8}},{storage:"i4",n:256,k:1536,variant:{cols:32,unroll:8}},{storage:"i4",n:6144,k:1536,variant:{cols:32,unroll:8}},{storage:"i4",n:1536,k:6144,variant:{cols:16,unroll:8}},{storage:"i4",n:1024,k:256,variant:{cols:16,unroll:8}},{storage:"i4",n:256,k:1024,variant:{cols:32,unroll:8}},{storage:"i8",n:256,k:5120,variant:{cols:16,unroll:16}},{storage:"i4",n:262144,k:2560,variant:{cols:32,unroll:16}},{storage:"i4",n:4096,k:1024,variant:{cols:32,unroll:8}},{storage:"i4",n:8192,k:1024,variant:{cols:32,unroll:8}},{storage:"i4",n:3840,k:1024,variant:{cols:32,unroll:8}},{storage:"i4",n:2112,k:2816,variant:{cols:16,unroll:8}}]},rowsThreadTarget:16384,parallelShapes:[{storage:"i4",n:8960,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:8},{storage:"i4",n:2048,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:256,k:1536,group:32,lanes:16,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:1536,k:2048,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:6144,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:1536,k:6144,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:1536,k:256,group:32,lanes:8,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:4096,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:512,k:1536,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:1536,k:4096,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:12288,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:1536,k:12288,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i8",n:262144,k:1536,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:8},{storage:"i4",n:2048,k:1536,group:512,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:256,k:1536,group:512,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:1536,k:2048,group:2048,lanes:32,packedActivations:!0},{storage:"i4",n:6144,k:1536,group:512,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:1536,k:6144,group:2048,lanes:32,packedActivations:!0},{storage:"i8",n:256,k:1536,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i8",n:1536,k:256,lanes:4,packedActivations:!1},{storage:"i4",n:4096,k:1536,group:512,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:512,k:1536,group:512,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:1536,k:4096,group:4096,lanes:32,packedActivations:!0},{storage:"i2",n:12288,k:1536,lanes:4,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i2",n:1536,k:12288,lanes:32,packedActivations:!0},{storage:"i4",n:10752,k:2560,group:32,lanes:4,packedActivations:!1,rowBlock:8},{storage:"i4",n:2048,k:2560,group:32,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:512,k:2560,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:256,k:2560,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:2560,k:2048,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:10240,k:2560,group:32,lanes:4,packedActivations:!1,rowBlock:8},{storage:"i4",n:2560,k:10240,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:2560,k:256,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:4096,k:2560,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:1024,k:2560,group:32,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:2560,k:4096,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i8",n:262144,k:2560,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:8},{storage:"i4",n:2048,k:2560,group:512,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:512,k:2560,group:512,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:2560,k:2048,group:2048,lanes:32,packedActivations:!0},{storage:"i4",n:10240,k:2560,group:512,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:2560,k:10240,group:2048,lanes:32,packedActivations:!0},{storage:"i8",n:256,k:2560,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i8",n:2560,k:256,lanes:8,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:4096,k:2560,group:512,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:1024,k:2560,group:512,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:2560,k:4096,group:4096,lanes:32,packedActivations:!0},{storage:"i4",n:256,k:3072,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:256,k:1024,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:15360,k:3840,group:32,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i4",n:8192,k:3840,group:32,lanes:8,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:4096,k:3840,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:2048,k:3840,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:512,k:3840,group:32,lanes:32,packedActivations:!1,rowBlock:2},{storage:"i4",n:3840,k:4096,group:32,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i4",n:3840,k:8192,group:32,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i4",n:3840,k:15360,group:32,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i4",n:262144,k:3840,group:32,lanes:8,packedActivations:!1,stagedActivations:!0,rowBlock:8},{storage:"i4",n:1024,k:7680,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:1024,k:4096,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:1024,k:8192,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:8192,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:8},{storage:"i4",n:4096,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:2048,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:2112,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:1024,k:2816,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:128,k:2816,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:2816,k:4096,group:32,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:2816,k:8192,group:32,lanes:16,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:2816,k:2112,group:32,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:262144,k:2816,group:32,lanes:8,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"bf16",n:2048,k:1536,lanes:16,packedActivations:!1},{storage:"bf16",n:256,k:1536,lanes:32,packedActivations:!1},{storage:"bf16",n:6144,k:1536,lanes:8,packedActivations:!1},{storage:"bf16",n:1536,k:6144,lanes:16,packedActivations:!1},{storage:"bf16",n:1536,k:256,lanes:8,packedActivations:!1},{storage:"bf16",n:4096,k:1536,lanes:8,packedActivations:!1},{storage:"bf16",n:512,k:1536,lanes:16,packedActivations:!1},{storage:"bf16",n:1536,k:4096,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"bf16",n:1536,k:12288,lanes:16,packedActivations:!1},{storage:"bf16",n:2048,k:2560,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"bf16",n:512,k:2560,lanes:32,packedActivations:!1},{storage:"bf16",n:256,k:2560,lanes:32,packedActivations:!1},{storage:"bf16",n:2560,k:2048,lanes:8,packedActivations:!1},{storage:"bf16",n:2560,k:10240,lanes:16,packedActivations:!1},{storage:"bf16",n:4096,k:2560,lanes:8,packedActivations:!1},{storage:"bf16",n:1024,k:2560,lanes:16,packedActivations:!1},{storage:"bf16",n:2560,k:4096,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:1024,k:256,group:32,lanes:8,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:2048,k:256,group:32,lanes:8,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:256,k:2048,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:262144,k:256,group:32,lanes:4,packedActivations:!1,stagedActivations:!0,rowBlock:8},{storage:"i8",n:256,k:3072,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i8",n:1024,k:256,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i8",n:256,k:1024,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i8",n:2048,k:256,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i8",n:256,k:2048,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i2",n:262144,k:1536,lanes:2,packedActivations:!1,stagedActivations:!0,rowBlock:8},{storage:"i4",n:256,k:5120,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i2",n:262144,k:2560,lanes:2,packedActivations:!1,stagedActivations:!0,rowBlock:8},{storage:"i4",n:4096,k:1024,group:32,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:8192,k:1024,group:32,lanes:8,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:3840,k:1024,group:32,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"bf16",n:8960,k:1536,lanes:8,packedActivations:!1},{storage:"bf16",n:1536,k:2048,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"bf16",n:12288,k:1536,lanes:8,packedActivations:!1},{storage:"bf16",n:10240,k:2560,lanes:16,packedActivations:!1,stagedActivations:!0},{storage:"bf16",n:2560,k:256,lanes:8,packedActivations:!1},{storage:"i4",n:262144,k:1536,group:32,lanes:8,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i8",n:256,k:5120,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i8",n:262144,k:256,lanes:4,packedActivations:!1,rowBlock:8},{storage:"i4",n:262144,k:2560,group:32,lanes:8,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i4",n:262144,k:1024,group:32,lanes:4,packedActivations:!1,stagedActivations:!0,rowBlock:8}]},provenance:{adapter:{vendor:"nvidia",architecture:"blackwell",device:"0x2c05",description:"NVIDIA GeForce RTX 5070 Ti"},families:{gemm:{sweep:"outputs/workbench/browser-nvidia-geforce-rtx-5070-ti/geometry-sweep_2026-11-18T08-51-46.json",sha256:"b9c253ebc734730800b6efb5fed85c650c2926f1aa665b20f7abfb32aaf623d5",date:"2026-11-18T08:51:56.313Z",candidateSet:"quick+",userAgent:["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36"],kernels:"5beadfe7409496c8",caseSet:"e6ddd45226ab2155"},attention:{sweep:"outputs/workbench/browser-nvidia-geforce-rtx-5070-ti/geometry-sweep_2026-11-18T08-51-46.json",sha256:"b9c253ebc734730800b6efb5fed85c650c2926f1aa665b20f7abfb32aaf623d5",date:"2026-11-18T08:51:56.313Z",candidateSet:"quick+",userAgent:["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36"],kernels:"c3f4a946ccbf1df9",caseSet:"9ee211cf69674928"},conv2d:{sweep:"outputs/workbench/browser-nvidia-geforce-rtx-5070-ti/geometry-sweep_2026-11-18T08-51-46.json",sha256:"b9c253ebc734730800b6efb5fed85c650c2926f1aa665b20f7abfb32aaf623d5",date:"2026-11-18T08:51:56.313Z",candidateSet:"quick+",userAgent:["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36"],kernels:"82887096d13feac2",caseSet:"02186e45558e4151"},"i8a8-linear":{sweep:"outputs/workbench/browser-nvidia-geforce-rtx-5070-ti/geometry-sweep_2026-11-18T08-51-46.json",sha256:"b9c253ebc734730800b6efb5fed85c650c2926f1aa665b20f7abfb32aaf623d5",date:"2026-11-18T08:51:56.313Z",candidateSet:"quick+",userAgent:["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36"],kernels:"834e8806e13400a9",caseSet:"3d32dc6f10559af2"},"i8a8-attention":{sweep:"outputs/workbench/browser-nvidia-geforce-rtx-5070-ti/geometry-sweep_2026-11-18T08-51-46.json",sha256:"b9c253ebc734730800b6efb5fed85c650c2926f1aa665b20f7abfb32aaf623d5",date:"2026-11-18T08:51:56.313Z",candidateSet:"quick+",userAgent:["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36"],kernels:"b605a1cbd123789d",caseSet:"8ab1a86b13087640"},"i8a8-conv3d":{sweep:"outputs/workbench/browser-nvidia-geforce-rtx-5070-ti/geometry-sweep_2026-11-18T08-51-46.json",sha256:"b9c253ebc734730800b6efb5fed85c650c2926f1aa665b20f7abfb32aaf623d5",date:"2026-11-18T08:51:56.313Z",candidateSet:"quick+",userAgent:["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36"],kernels:"c91b3368411e71d9",caseSet:"27ce9da45b359b14"}}}};var T$={id:"apple-m5",match:{vendor:"apple",architecture:"metal-3",description:"Apple M5"},gemmRows:[{maxRows:16,geometry:{regM:1,regN:4,wgX:4,wgY:16}},{maxRows:32,geometry:{regM:4,regN:4,wgX:16,wgY:8,form:"tas-tb-un"}},{maxRows:64,geometry:{regM:4,regN:4,wgX:8,wgY:16,form:"tas-tb-un"}},{maxRows:128,geometry:{regM:4,regN:4,wgX:8,wgY:16,form:"tas-tb-un"}},{maxRows:256,geometry:{regM:4,regN:4,wgX:8,wgY:16,form:"tas-tb-un"}},{maxRows:512,geometry:{regM:8,regN:4,wgX:8,wgY:16,form:"tas-tb-un"}},{maxRows:Number.POSITIVE_INFINITY,geometry:{regM:8,regN:8,wgX:16,wgY:16}}],attention:{qk:{regM:8,regN:8,wgX:16,wgY:16},pv:{regM:8,regN:8,wgX:16,wgY:16}},conv2d:{rows64:{regM:8,regN:4,wgX:16,wgY:8,form:"tas-tb-un",decode:"counter"},rows32:{regM:4,regN:4,wgX:16,wgY:8,form:"tas-tb-un",decode:"counter"}},i8a8:{linear:[{maxRows:256,geometry:{regM:4,regN:4,wgX:16,wgY:4,tileK:32}},{maxRows:512,geometry:{regM:8,regN:4,wgX:16,wgY:4,tileK:16,skeleton:"vec4"}},{maxRows:Number.POSITIVE_INFINITY,geometry:{regM:8,regN:8,wgX:8,wgY:16,tileK:16}}],attentionQk:{regM:8,regN:8,wgX:8,wgY:16,tileK:16},attentionPv:{regM:8,regN:8,wgX:16,wgY:8,tileK:16},conv3d:{regM:8,regN:8,wgX:8,wgY:16,tileK:16}},linearGemv:{sequential:{variant:{cols:32,unroll:4},shapes:[{storage:"bf16",n:8960,k:1536,variant:{cols:16,unroll:8}},{storage:"bf16",n:2048,k:1536,variant:{cols:16,unroll:16}},{storage:"bf16",n:256,k:1536,variant:{cols:16,unroll:16}},{storage:"bf16",n:1536,k:2048,variant:{cols:16,unroll:8}},{storage:"bf16",n:6144,k:1536,variant:{cols:16,unroll:8}},{storage:"bf16",n:1536,k:6144,variant:{cols:16,unroll:16}},{storage:"bf16",n:1536,k:256,variant:{cols:32,unroll:16}},{storage:"bf16",n:4096,k:1536,variant:{cols:16,unroll:8}},{storage:"bf16",n:512,k:1536,variant:{cols:16,unroll:16}},{storage:"bf16",n:1536,k:4096,variant:{cols:16,unroll:16}},{storage:"bf16",n:12288,k:1536,variant:{cols:16,unroll:8}},{storage:"bf16",n:1536,k:12288,variant:{cols:16,unroll:16}},{storage:"bf16",n:10752,k:2560,variant:{cols:16,unroll:8}},{storage:"bf16",n:2048,k:2560,variant:{cols:16,unroll:8}},{storage:"bf16",n:512,k:2560,variant:{cols:16,unroll:16}},{storage:"bf16",n:256,k:2560,variant:{cols:16,unroll:16}},{storage:"bf16",n:2560,k:2048,variant:{cols:16,unroll:8}},{storage:"bf16",n:2560,k:10240,variant:{cols:16,unroll:8}},{storage:"bf16",n:2560,k:256,variant:{cols:16,unroll:16}},{storage:"bf16",n:4096,k:2560,variant:{cols:16,unroll:8}},{storage:"bf16",n:1024,k:2560,variant:{cols:16,unroll:16}},{storage:"bf16",n:2560,k:4096,variant:{cols:16,unroll:8}},{storage:"i4",n:8960,k:1536,variant:{cols:32,unroll:2}},{storage:"i4",n:1536,k:256,variant:{cols:32,unroll:2}},{storage:"i4",n:1536,k:12288,variant:{cols:64,unroll:2}},{storage:"i4",n:262144,k:1536,variant:{cols:16,unroll:8}},{storage:"i4",n:256,k:3072,variant:{cols:16,unroll:2}},{storage:"i4",n:1024,k:256,variant:{cols:64,unroll:2}},{storage:"i4",n:256,k:1024,variant:{cols:16,unroll:2}},{storage:"i4",n:2048,k:256,variant:{cols:32,unroll:2}},{storage:"i4",n:256,k:2048,variant:{cols:16,unroll:2}},{storage:"i8",n:256,k:3072,variant:{cols:16,unroll:4}},{storage:"i8",n:256,k:1024,variant:{cols:16,unroll:4}},{storage:"i8",n:256,k:2048,variant:{cols:16,unroll:4}},{storage:"i8",n:256,k:1536,variant:{cols:16,unroll:4}},{storage:"i4",n:10752,k:2560,variant:{cols:16,unroll:2}},{storage:"i4",n:256,k:2560,variant:{cols:16,unroll:2}},{storage:"i4",n:2560,k:256,variant:{cols:32,unroll:2}},{storage:"i4",n:262144,k:2560,variant:{cols:128,unroll:8}},{storage:"i4",n:256,k:5120,variant:{cols:16,unroll:2}},{storage:"i4",n:15360,k:3840,variant:{cols:64,unroll:2}},{storage:"i4",n:8192,k:3840,variant:{cols:32,unroll:2}},{storage:"i4",n:4096,k:3840,variant:{cols:256,unroll:2}},{storage:"i4",n:2048,k:3840,variant:{cols:16,unroll:2}},{storage:"i4",n:512,k:3840,variant:{cols:16,unroll:2}},{storage:"i4",n:3840,k:4096,variant:{cols:32,unroll:2}},{storage:"i4",n:3840,k:8192,variant:{cols:256,unroll:2}},{storage:"i4",n:3840,k:15360,variant:{cols:256,unroll:2}},{storage:"i4",n:262144,k:3840,variant:{cols:16,unroll:2}},{storage:"i4",n:1024,k:7680,variant:{cols:32,unroll:2}},{storage:"i4",n:4096,k:1024,variant:{cols:32,unroll:2}},{storage:"i4",n:1024,k:4096,variant:{cols:32,unroll:2}},{storage:"i4",n:8192,k:1024,variant:{cols:32,unroll:2}},{storage:"i4",n:1024,k:8192,variant:{cols:32,unroll:2}},{storage:"i4",n:3840,k:1024,variant:{cols:32,unroll:2}},{storage:"i4",n:262144,k:1024,variant:{cols:16,unroll:8}},{storage:"i4",n:8192,k:2816,variant:{cols:32,unroll:8}},{storage:"i4",n:4096,k:2816,variant:{cols:32,unroll:2}},{storage:"i4",n:2048,k:2816,variant:{cols:16,unroll:2}},{storage:"i4",n:2112,k:2816,variant:{cols:256,unroll:2}},{storage:"i4",n:1024,k:2816,variant:{cols:32,unroll:2}},{storage:"i4",n:128,k:2816,variant:{cols:16,unroll:2}},{storage:"i4",n:2816,k:4096,variant:{cols:64,unroll:2}},{storage:"i4",n:2816,k:8192,variant:{cols:32,unroll:2}},{storage:"i4",n:262144,k:2816,variant:{cols:32,unroll:8}},{storage:"i4",n:12288,k:1536,variant:{cols:32,unroll:2}},{storage:"i8",n:256,k:2560,variant:{cols:16,unroll:4}}]},rowsThreadTarget:16384,parallelShapes:[{storage:"i4",n:8960,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:2048,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:256,k:1536,group:32,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i4",n:1536,k:2048,group:32,lanes:8,packedActivations:!1,rowBlock:4},{storage:"i4",n:6144,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:1536,k:6144,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:1536,k:256,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:4096,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:512,k:1536,group:32,lanes:8,packedActivations:!1,rowBlock:4},{storage:"i4",n:1536,k:4096,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:12288,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:1536,k:12288,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i8",n:262144,k:1536,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i4",n:2048,k:1536,group:512,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:256,k:1536,group:512,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i4",n:1536,k:2048,group:2048,lanes:32,packedActivations:!0},{storage:"i4",n:6144,k:1536,group:512,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:1536,k:6144,group:2048,lanes:32,packedActivations:!0},{storage:"i8",n:256,k:1536,lanes:32,packedActivations:!1,rowBlock:4},{storage:"i8",n:1536,k:256,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:4096,k:1536,group:512,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:512,k:1536,group:512,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i4",n:1536,k:4096,group:4096,lanes:32,packedActivations:!0},{storage:"i2",n:12288,k:1536,lanes:2,packedActivations:!1,rowBlock:4},{storage:"i2",n:1536,k:12288,lanes:32,packedActivations:!0},{storage:"i4",n:10752,k:2560,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:2048,k:2560,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:512,k:2560,group:32,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i4",n:256,k:2560,group:32,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i4",n:2560,k:2048,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:10240,k:2560,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:2560,k:10240,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:2560,k:256,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:4096,k:2560,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:1024,k:2560,group:32,lanes:8,packedActivations:!1,rowBlock:4},{storage:"i4",n:2560,k:4096,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i8",n:262144,k:2560,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i4",n:2048,k:2560,group:512,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:512,k:2560,group:512,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i4",n:2560,k:2048,group:2048,lanes:32,packedActivations:!0},{storage:"i4",n:10240,k:2560,group:512,lanes:16,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i4",n:2560,k:10240,group:2048,lanes:32,packedActivations:!0},{storage:"i8",n:256,k:2560,lanes:32,packedActivations:!1,rowBlock:4},{storage:"i8",n:2560,k:256,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:4096,k:2560,group:512,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:1024,k:2560,group:512,lanes:8,packedActivations:!1,rowBlock:4},{storage:"i4",n:2560,k:4096,group:4096,lanes:32,packedActivations:!0},{storage:"i4",n:256,k:3072,group:32,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i4",n:256,k:1024,group:32,lanes:32,packedActivations:!1},{storage:"i4",n:15360,k:3840,group:32,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i4",n:8192,k:3840,group:32,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i4",n:4096,k:3840,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:2048,k:3840,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:512,k:3840,group:32,lanes:32,packedActivations:!1,rowBlock:2},{storage:"i4",n:3840,k:4096,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:3840,k:8192,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:3840,k:15360,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:262144,k:3840,group:32,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i4",n:1024,k:7680,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:1024,k:4096,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:1024,k:8192,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:8192,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:4096,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:2048,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:2112,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:8},{storage:"i4",n:1024,k:2816,group:32,lanes:8,packedActivations:!1,rowBlock:4},{storage:"i4",n:128,k:2816,group:32,lanes:32,packedActivations:!1},{storage:"i4",n:2816,k:4096,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:2816,k:8192,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:2816,k:2112,group:32,lanes:2,packedActivations:!1,rowBlock:4},{storage:"i4",n:262144,k:2816,group:32,lanes:16,packedActivations:!1,rowBlock:4},{storage:"bf16",n:2048,k:1536,lanes:16,packedActivations:!1},{storage:"bf16",n:256,k:1536,lanes:32,packedActivations:!1},{storage:"bf16",n:6144,k:1536,lanes:8,packedActivations:!1},{storage:"bf16",n:1536,k:6144,lanes:16,packedActivations:!1},{storage:"bf16",n:1536,k:256,lanes:8,packedActivations:!1},{storage:"bf16",n:4096,k:1536,lanes:8,packedActivations:!1},{storage:"bf16",n:512,k:1536,lanes:16,packedActivations:!1},{storage:"bf16",n:1536,k:4096,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"bf16",n:1536,k:12288,lanes:16,packedActivations:!1},{storage:"bf16",n:2048,k:2560,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"bf16",n:512,k:2560,lanes:32,packedActivations:!1},{storage:"bf16",n:256,k:2560,lanes:32,packedActivations:!1},{storage:"bf16",n:2560,k:2048,lanes:8,packedActivations:!1},{storage:"bf16",n:2560,k:10240,lanes:16,packedActivations:!1},{storage:"bf16",n:4096,k:2560,lanes:8,packedActivations:!1},{storage:"bf16",n:1024,k:2560,lanes:16,packedActivations:!1},{storage:"bf16",n:2560,k:4096,lanes:16,packedActivations:!1},{storage:"i4",n:1024,k:256,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:2048,k:256,group:32,lanes:4,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i4",n:256,k:2048,group:32,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i8",n:256,k:3072,lanes:16,packedActivations:!1,rowBlock:2},{storage:"i8",n:1024,k:256,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i8",n:256,k:1024,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i8",n:2048,k:256,lanes:4,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i8",n:256,k:2048,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:4},{storage:"i4",n:262144,k:2560,group:32,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i4",n:256,k:5120,group:32,lanes:16,packedActivations:!1,rowBlock:4},{storage:"i4",n:3840,k:1024,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"bf16",n:8960,k:1536,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"bf16",n:12288,k:1536,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"bf16",n:262144,k:1536,lanes:16,packedActivations:!1,stagedActivations:!0},{storage:"bf16",n:10752,k:2560,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"bf16",n:10240,k:2560,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"bf16",n:262144,k:2560,lanes:16,packedActivations:!1}]},provenance:{adapter:{vendor:"apple",architecture:"metal-3",device:"0x0000",description:"Apple M5"},families:{gemm:{sweep:"outputs/workbench/browser-apple-m5/geometry-sweep_2026-11-23T15-06-54.json",sha256:"afc2d8e55efba83fe92e394f78bc9f065d5597d3ad3cc88071b8d0bdb46f36ad",date:"2026-11-23T15:06:51.706Z",candidateSet:"full",userAgent:["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"],kernels:"743eba3965aa8f5d",caseSet:"e6ddd45226ab2155"},attention:{sweep:"outputs/workbench/browser-apple-m5/geometry-sweep_2026-11-23T15-06-54.json",sha256:"afc2d8e55efba83fe92e394f78bc9f065d5597d3ad3cc88071b8d0bdb46f36ad",date:"2026-11-23T15:06:51.706Z",candidateSet:"full",userAgent:["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"],kernels:"c3f4a946ccbf1df9",caseSet:"9ee211cf69674928"},conv2d:{sweep:"outputs/workbench/browser-apple-m5/geometry-sweep_2026-11-23T15-06-54.json",sha256:"afc2d8e55efba83fe92e394f78bc9f065d5597d3ad3cc88071b8d0bdb46f36ad",date:"2026-11-23T15:06:51.706Z",candidateSet:"full",userAgent:["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"],kernels:"82887096d13feac2",caseSet:"02186e45558e4151"},"i8a8-linear":{sweep:"outputs/workbench/browser-apple-m5/geometry-sweep_2026-11-23T15-06-54.json",sha256:"afc2d8e55efba83fe92e394f78bc9f065d5597d3ad3cc88071b8d0bdb46f36ad",date:"2026-11-23T15:06:51.706Z",candidateSet:"full",userAgent:["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"],kernels:"221915f80d9eaabf",caseSet:"3d32dc6f10559af2"},"i8a8-attention":{sweep:"outputs/workbench/browser-apple-m5/geometry-sweep_2026-11-23T15-06-54.json",sha256:"afc2d8e55efba83fe92e394f78bc9f065d5597d3ad3cc88071b8d0bdb46f36ad",date:"2026-11-23T15:06:51.706Z",candidateSet:"full",userAgent:["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"],kernels:"43c3180afc0bc5cd",caseSet:"8ab1a86b13087640"},"i8a8-conv3d":{sweep:"outputs/workbench/browser-apple-m5/geometry-sweep_2026-11-23T15-06-54.json",sha256:"afc2d8e55efba83fe92e394f78bc9f065d5597d3ad3cc88071b8d0bdb46f36ad",date:"2026-11-23T15:06:51.706Z",candidateSet:"full",userAgent:["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"],kernels:"a1666319e42c7dcd",caseSet:"27ce9da45b359b14"}}}};var I$={id:"apple-metal-3-shared",match:{vendor:"apple",architecture:"metal-3"},gemmRows:[{maxRows:16,geometry:{regM:1,regN:4,wgX:4,wgY:16}},{maxRows:32,geometry:{regM:2,regN:4,wgX:8,wgY:16}},{maxRows:64,geometry:{regM:4,regN:4,wgX:8,wgY:16}},{maxRows:128,geometry:{regM:4,regN:4,wgX:8,wgY:16}},{maxRows:256,geometry:{regM:4,regN:4,wgX:8,wgY:16}},{maxRows:512,geometry:{regM:4,regN:4,wgX:8,wgY:16}},{maxRows:Number.POSITIVE_INFINITY,geometry:{regM:8,regN:8,wgX:16,wgY:16}}],attention:{qk:{regM:8,regN:8,wgX:16,wgY:16},pv:{regM:8,regN:8,wgX:16,wgY:16}},conv2d:{rows64:{regM:8,regN:4,wgX:16,wgY:8,form:"tas-tb-un",decode:"counter"},rows32:{regM:8,regN:4,wgX:16,wgY:4,decode:"counter"}},i8a8:{linear:[{maxRows:256,geometry:{regM:4,regN:4,wgX:16,wgY:4,tileK:32}},{maxRows:512,geometry:{regM:8,regN:4,wgX:16,wgY:8,tileK:32}},{maxRows:Number.POSITIVE_INFINITY,geometry:{regM:8,regN:8,wgX:8,wgY:16,tileK:16}}],attentionQk:{regM:8,regN:8,wgX:8,wgY:16,tileK:16},attentionPv:{regM:8,regN:8,wgX:16,wgY:8,tileK:16},conv3d:{regM:8,regN:8,wgX:8,wgY:16,tileK:16}},provenance:{adapters:[{vendor:"apple",architecture:"metal-3",device:"0x0000",description:"Apple M5"},{vendor:"apple",architecture:"metal-3",device:"0x0000",description:"Apple M2"}],families:{gemm:{sweep:"outputs/workbench/browser-apple-m5/geometry-sweep_2026-11-23T15-06-54.json, outputs/workbench/browser-apple-m2/geometry-sweep_2026-11-23T16-05-49.json, outputs/workbench/browser-apple-m2/geometry-sweep_2026-11-23T19-57-12.json",sha256:"afc2d8e55efba83fe92e394f78bc9f065d5597d3ad3cc88071b8d0bdb46f36ad, 549662a1b508bb221cdb9a92300b3931c423f11b7f660fa460580f3adedf6b20, 7c41b98e313f9ed0d1b0fc33afdb1396a305546beaafb556a2ade8b874e0ce0c",date:"2026-11-23T15:06:51.706Z, 2026-11-23T16:05:49.220Z, 2026-11-23T19:57:10.658Z",candidateSet:"full, full, full",userAgent:["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"],kernels:"612164d8782b09d8",caseSet:"e6ddd45226ab2155"},attention:{sweep:"outputs/workbench/browser-apple-m5/geometry-sweep_2026-11-23T15-06-54.json, outputs/workbench/browser-apple-m2/geometry-sweep_2026-11-24T03-55-49.json",sha256:"afc2d8e55efba83fe92e394f78bc9f065d5597d3ad3cc88071b8d0bdb46f36ad, 16ecbb89ccff0ddfe807d10cd808e7feaf44afc623d71c1637cee45e0296d103",date:"2026-11-23T15:06:51.706Z, 2026-11-24T03:55:48.869Z",candidateSet:"full, full",userAgent:["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"],kernels:"c3f4a946ccbf1df9",caseSet:"9ee211cf69674928"},conv2d:{sweep:"outputs/workbench/browser-apple-m5/geometry-sweep_2026-11-23T15-06-54.json, outputs/workbench/browser-apple-m2/geometry-sweep_2026-11-23T15-54-00.json, outputs/workbench/browser-apple-m2/geometry-sweep_2026-11-24T03-55-49.json",sha256:"afc2d8e55efba83fe92e394f78bc9f065d5597d3ad3cc88071b8d0bdb46f36ad, f0509a5a73be99ae19c8d7935cbbbec7a192d717c18193b883cd301fb4568db1, 16ecbb89ccff0ddfe807d10cd808e7feaf44afc623d71c1637cee45e0296d103",date:"2026-11-23T15:06:51.706Z, 2026-11-23T15:54:00.903Z, 2026-11-24T03:55:48.869Z",candidateSet:"full, full, full",userAgent:["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"],kernels:"d1e470feadf2879e",caseSet:"02186e45558e4151"},"i8a8-linear":{sweep:"outputs/workbench/browser-apple-m5/geometry-sweep_2026-11-23T15-06-54.json, outputs/workbench/browser-apple-m2/geometry-sweep_2026-11-23T15-53-18.json, outputs/workbench/browser-apple-m2/geometry-sweep_2026-11-23T19-57-12.json, outputs/workbench/browser-apple-m2/geometry-sweep_2026-11-24T03-55-49.json",sha256:"afc2d8e55efba83fe92e394f78bc9f065d5597d3ad3cc88071b8d0bdb46f36ad, b85e0950e55ff2b9eb14f788614c5f9e02663539da0bce34bb3fe45f7cd62d8e, 7c41b98e313f9ed0d1b0fc33afdb1396a305546beaafb556a2ade8b874e0ce0c, 16ecbb89ccff0ddfe807d10cd808e7feaf44afc623d71c1637cee45e0296d103",date:"2026-11-23T15:06:51.706Z, 2026-11-23T15:53:17.976Z, 2026-11-23T19:57:10.658Z, 2026-11-24T03:55:48.869Z",candidateSet:"full, full, full, full",userAgent:["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"],kernels:"90d134c66b4e1e91",caseSet:"3d32dc6f10559af2"},"i8a8-attention":{sweep:"outputs/workbench/browser-apple-m5/geometry-sweep_2026-11-23T15-06-54.json, outputs/workbench/browser-apple-m2/geometry-sweep_2026-11-24T03-55-49.json",sha256:"afc2d8e55efba83fe92e394f78bc9f065d5597d3ad3cc88071b8d0bdb46f36ad, 16ecbb89ccff0ddfe807d10cd808e7feaf44afc623d71c1637cee45e0296d103",date:"2026-11-23T15:06:51.706Z, 2026-11-24T03:55:48.869Z",candidateSet:"full, full",userAgent:["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"],kernels:"43c3180afc0bc5cd",caseSet:"8ab1a86b13087640"},"i8a8-conv3d":{sweep:"outputs/workbench/browser-apple-m5/geometry-sweep_2026-11-23T15-06-54.json, outputs/workbench/browser-apple-m2/geometry-sweep_2026-11-24T03-55-49.json",sha256:"afc2d8e55efba83fe92e394f78bc9f065d5597d3ad3cc88071b8d0bdb46f36ad, 16ecbb89ccff0ddfe807d10cd808e7feaf44afc623d71c1637cee45e0296d103",date:"2026-11-23T15:06:51.706Z, 2026-11-24T03:55:48.869Z",candidateSet:"full, full",userAgent:["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"],kernels:"a1666319e42c7dcd",caseSet:"27ce9da45b359b14"}}}};var zB=e=>{let t=n=>Object.freeze({...n});return Object.freeze({id:e.id,...e.match===void 0?{}:{match:Object.freeze({...e.match})},gemmRows:Object.freeze(e.gemmRows.map(n=>Object.freeze({maxRows:n.maxRows,geometry:t(n.geometry)}))),attention:Object.freeze({qk:t(e.attention.qk),pv:t(e.attention.pv)}),conv2d:Object.freeze({rows64:t(e.conv2d.rows64),rows32:t(e.conv2d.rows32)}),i8a8:Object.freeze({linear:Object.freeze(e.i8a8.linear.map(n=>Object.freeze({maxRows:n.maxRows,geometry:t(n.geometry)}))),attentionQk:t(e.i8a8.attentionQk),attentionPv:t(e.i8a8.attentionPv),conv3d:t(e.i8a8.conv3d)}),...e.attentionOnline===void 0?{}:{attentionOnline:Object.freeze({...e.attentionOnline})},...e.linearGemv===void 0?{}:{linearGemv:Object.freeze({sequential:Object.freeze({variant:Object.freeze({...e.linearGemv.sequential.variant}),shapes:Object.freeze(e.linearGemv.sequential.shapes.map(n=>Object.freeze({...n,variant:Object.freeze({...n.variant})})))}),rowsThreadTarget:e.linearGemv.rowsThreadTarget,parallelShapes:Object.freeze(e.linearGemv.parallelShapes.map(n=>Object.freeze({...n})))})},...e.gemmGrid===void 0?{}:{gemmGrid:Object.freeze({ladder:Object.freeze(e.gemmGrid.ladder.map(t)),keepLargest:Object.freeze({...e.gemmGrid.keepLargest}),minWorkgroups:e.gemmGrid.minWorkgroups,maxPadding:e.gemmGrid.maxPadding})},...e.provenance===void 0?{}:{provenance:Object.freeze({...e.provenance.adapters===void 0?{adapter:Object.freeze({...e.provenance.adapter})}:{adapters:Object.freeze(e.provenance.adapters.map(n=>Object.freeze({...n})))},families:Object.freeze(Object.fromEntries(Object.entries(e.provenance.families).map(([n,r])=>[n,Object.freeze({...r,...r.userAgent===void 0?{}:{userAgent:Object.freeze([...r.userAgent])}})]))),...e.provenance.attentionBench===void 0?{}:{attentionBench:Object.freeze({...e.provenance.attentionBench})}})}})},Yi=Object.freeze([O$,B$,C$,T$,I$].map(zB));var Dr=(e,t)=>{if(E("static_quantize params",{count:e}),!Number.isFinite(t)||t<0||Math.fround(t)!==t)throw new $("static_quantize: scale must be non-negative, finite and exactly representable as f32");let n=new Uint32Array(260),r=new Float32Array(1),o=new Uint32Array(r.buffer);if(n[0]=e,n[258]=t===0?1:0,t===0)return n;for(let a=0;a<128;a++){let s=a+.5,i=2**(Math.floor(Math.log2(s))-24),d=a%2===0,c=(s+(d?i:-i))*t;r[0]=c,(r[0]<c||d&&r[0]===c)&&o[0]++,n[1+a]=o[0]}for(let a=0;a<=128;a++)r[0]=a*t,n[129+a]=o[0];return n},pn=128,$s=(e,t="  ")=>`${t}let c_guess = min(u32(bitcast<f32>(magnitude) / bitcast<f32>(${e}(130u)) + 0.5), 128u);
${t}let off_guess = ((c_guess > 0u) & (magnitude < ${e}(c_guess))) |
${t}  ((c_guess < 128u) & (magnitude >= ${e}(c_guess + 1u)));`,N$=`  var lo = 0u;
  var hi = 128u;
  while (lo < hi) {
    let mid = (lo + hi) >> 1u;
    if (magnitude >= word(1u + mid)) { lo = mid + 1u; }
    else { hi = mid; }
  }`,Mg=`fn quantize(bits: u32) -> u32 {
  if (word(258u) != 0u) { return bits; }
  let magnitude = bits & 0x7fffffffu;
  if (magnitude > 0x7f800000u) { return bits | 0x00400000u; }
  let sign = bits & 0x80000000u;
  let cap = select(127u, 128u, sign != 0u);
${$s("word")}
  // The output word of the guess loads with the check (it is discarded when the check fails)
  let guessed = word(129u + min(c_guess, cap));
  if (!off_guess) { return guessed | sign; }
${N$}
  let level = min(lo, cap);
  return word(129u + level) | sign;
}`,G$="static_quantize:v2:f32:wg128",M$=`// karume static_quantize: SRQ with a fixed f32 scale (ADR 0097)
@group(0) @binding(0) var<uniform> params: array<vec4<u32>, 65>;
@group(0) @binding(1) var<storage, read> input: array<u32>;
@group(0) @binding(2) var<storage, read_write> output: array<u32>;
fn word(index: u32) -> u32 { return params[index >> 2u][index & 3u]; }
${Mg}
@compute @workgroup_size(${pn})
fn main(@builtin(global_invocation_id) gid: vec3<u32>, @builtin(num_workgroups) groups: vec3<u32>) {
  let stride = groups.x * ${pn}u;
  var i = gid.x;
  while (i < word(0u)) {
    output[i] = quantize(input[i]);
    i += stride;
  }
}
`,L$=(e,t)=>{if(!Number.isSafeInteger(e)||e<0||e%4!==0)throw new $(`static_quantize packed: element count ${e} is not a non-negative integer multiple of 4`);if(t===0)throw new $("static_quantize packed: scale 0 (identity) cannot be represented in packed int8");return Dr(e,t)},D$="static_quantize:v2:packed-i8:wg128",F$=`// karume static_quantize packed: SRQ with a fixed f32 scale written as 4 int8 codes per u32 word (ADR 0105)
@group(0) @binding(0) var<uniform> params: array<vec4<u32>, 65>;
@group(0) @binding(1) var<storage, read> input: array<u32>;
@group(0) @binding(2) var<storage, read_write> output: array<u32>;
fn word(index: u32) -> u32 { return params[index >> 2u][index & 3u]; }
fn quantizeCode(bits: u32) -> u32 {
  let magnitude = bits & 0x7fffffffu;
${$s("word")}
  var lo = c_guess;
  if (off_guess) {
${N$.replace("  var lo = 0u;","  lo = 0u;").replace(/^/gm,"  ")}
  }
  let sign = bits & 0x80000000u;
  let level = min(lo, select(127u, 128u, sign != 0u));
  // Negatives are the low 8 bits of the two's complement (level 0 has no sign slot and falls to +0)
  return select(level, (0u - level) & 255u, sign != 0u);
}
// Code storage for one tile (${pn} elements)
var<workgroup> codes: array<u32, ${pn}>;
@compute @workgroup_size(${pn})
fn main(
  @builtin(local_invocation_index) lid: u32,
  @builtin(workgroup_id) wg: vec3<u32>,
  @builtin(num_workgroups) groups: vec3<u32>,
) {
  let count = word(0u);
  let tiles = (count + ${pn-1}u) / ${pn}u;
  // Tile selection depends on workgroup_id alone = the barrier below is uniform even at the edge
  for (var tile = wg.x; tile < tiles; tile += groups.x) {
    let index = tile * ${pn}u + lid;
    var code = 0u;
    if (index < count) { code = quantizeCode(input[index]); }
    codes[lid] = code;
    workgroupBarrier();
    // The element count is a multiple of 4 (the params check), so a word is either entirely in range
    // or entirely out of range
    if (lid < ${pn/4}u) {
      let base = lid * 4u;
      if (tile * ${pn}u + base < count) {
        output[tile * ${pn/4}u + lid] = codes[base] |
          (codes[base + 1u] << 8u) | (codes[base + 2u] << 16u) | (codes[base + 3u] << 24u);
      }
    }
    // Every thread finishes the reads above before the next tile overwrites codes (WAR)
    workgroupBarrier();
  }
}
`;var Je=e=>{if(e==="i2")return 64;if(e==="i4")return 32;if(e==="i8")return 16;if(e==="f16"||e==="bf16")return 8;if(e==="f32")return 4;let t=e;throw new $(`linear_gemv: unhandled weight storage: ${JSON.stringify(t)}`)},Lg=e=>{if(e==="f16"||e==="bf16"||e==="f32")throw new $(`linear_gemv: row blocks are not supported for ${e} storage (M=1 variant only)`)},Kn=e=>e==="f16"||e==="bf16"||e==="f32",Qi=(e,t)=>{if(Kn(e))throw new $(`linear_gemv_parallel: ${e} storage has no ${t} form (the plain and the staged-activation forms only)`)},W$=256,Dg=(e,t)=>(t===void 0?void 0:e.sequential.shapes.find(n=>n.storage===t.storage&&n.n===t.n&&n.k===t.k)?.variant)??e.sequential.variant,Eo=64,qB=256,KB=(e,t,n,r,o=e.rowsThreadTarget)=>{if(Lg(t),!Number.isSafeInteger(n)||n<1||n>Eo)throw new $(`linear_gemv: row count ${n} is outside 1..${Eo}`);if(!Number.isSafeInteger(r)||r<1)throw new $(`linear_gemv: column count ${r} is not a positive integer`);let a=qB/Je(t),s=1;for(;s*2<=Math.min(n,a);)s*=2;for(;s>1&&r*Math.ceil(n/s)<o;)s/=2;return s},z$=(e,t,n,r,o)=>({...Dg(e),rows:KB(e,t,n,r,o)}),Xi=(e,t="linear_gemv")=>{let{cols:n,unroll:r}=e;if(!Number.isSafeInteger(n)||n<1||n>W$)throw new $(`${t}: cols must be an integer in 1..${W$} (${n})`);if(!Number.isSafeInteger(r)||r<1)throw new $(`${t}: unroll must be a positive integer (${r})`)},q$=e=>{Xi(e);let{rows:t}=e;if(!Number.isSafeInteger(t)||t<1||t>Eo)throw new $(`linear_gemv: rows must be an integer in 1..${Eo} (${t})`)},Co=(e,t)=>{let n=Je(e),r=vt("linear_gemv",e,t);if(t===void 0)return r;if(r===void 0||t<n)throw new $(`linear_gemv: group_size ${t} is not a power of two that is at least ${n} (1 word = ${n} elements would cross a group)`);return r},vs=(e,t,n,r,o)=>{let a=Je(e);if(Co(e,o),(e==="f16"||e==="bf16"||e==="f32")&&t!==1)throw new $(`linear_gemv params: ${e} storage supports only m=1 (${t})`);if(!Number.isSafeInteger(t)||t<1||t>Eo)throw new $(`linear_gemv params: m must be an integer in 1..${Eo} (${t})`);if(!Number.isSafeInteger(r)||r<0||r%a!==0)throw new $(`linear_gemv params: k must be a non-negative integer multiple of ${a} (${r})`);if(o!==void 0&&r%o!==0)throw new $(`linear_gemv params: k=${r} is not divisible by group_size ${o}`);return Ce("linear",t,n,r)},va=8,K$=(e,t,n,r,o)=>{if(!Number.isSafeInteger(t)||t<1||t>va)throw new $(`linear_gemv_parallel params: m must be an integer in 1..${va} (${t})`);return Kn(e)?(vs(e,1,n,r,o),Ce("linear",t,n,r)):vs(e,t,n,r,o)},V$=(e,t,n)=>(Xi(n),Co(e,t),`linear_gemv:v1:f32:c${n.cols}u${n.unroll}${Ve(e)}${Vt(t)}`),H$=(e,t,n)=>(q$(n),Lg(e),Co(e,t),`linear_gemv:v2:f32:c${n.cols}u${n.unroll}r${n.rows}${Ve(e)}${Vt(t)}`),Zi=(e,t,n=!1,r=!1)=>`@group(0) @binding(1) var<storage, read> x: array<vec4<${r?"u32":"f32"}>>;
// Row starts are 16 B aligned because k % ${e} == 0 (guaranteed by the eligibility check)
@group(0) @binding(2) var<storage, read> w: array<vec4<${t==="f32"?"f32":"u32"}>>;
@group(0) @binding(3) var<storage, read> bias: array<f32>;
@group(0) @binding(4) var<storage, read_write> out: array<${n?"u32":"f32"}>;
${t==="f16"||t==="bf16"||t==="f32"?"":"@group(0) @binding(5) var<storage, read> wscale: array<f32>;"}`,Oo=(e,t,n,r,o="",a=!1,s=!0)=>{let i=Je(e),d=e==="i4"?`
    let ws${t} = wscale[scale_base + ((unit${t} * ${i}u) >> ${r}u)];`:"",c=s?`
    let xq${t} = ${o}unit${t} * ${i/(a?16:4)}u;`:"";return`    let unit${t} = ${n};
    let pw${t} = w[row_base + unit${t}];${d}${c}`},br=["x","y","z","w"],pu=e=>`(${e}) ^ (((${e}) >> 3u) & 7u)`,Sa=(e,t,n,r,o=!1)=>{if(o){if(e)throw new $("linear_gemv: staged activations take f32 quads only");return`    let ${n} = sx[${pu(`sx_base + ${r}u`)}];`}if(!e)return`    let ${n} = x[xq${t} + ${r}u];`;let a=r>>2;return`${r%4===0?`    let xp${t}_${a} = x[xq${t} + ${a}u];
`:""}    let ${n} = vec4<f32>(unpack4xI8(xp${t}_${a}.${br[r&3]})) * dims.x_scale;`},Fr=(e,t,n)=>e?`    acc = fma(${t}, ${n}, acc);`:`    acc = acc + ${t} * ${n};`,uu=e=>`f32(i32(${e}) - 8)`,Y$=(e,t=!1,n=!1,r=!1)=>{let o=["x","y","z","w"];return o.map((a,s)=>{let i=`b${e}_${s}`,d=`xa${e}_${s}`,c=`xb${e}_${s}`,l=o.flatMap((u,p)=>{let f=p<2?d:c,m=o[p*2%4],g=o[(p*2+1)%4];return[Fr(n,`${f}.${m}`,`(${uu(`${i}.${u} & 0xFu`)} * ws${e})`),Fr(n,`${f}.${g}`,`(${uu(`${i}.${u} >> 4u`)} * ws${e})`)]}).join(`
`);return`    let ${i} = unpack4xU8(pw${e}.${a});
${Sa(t,e,d,s*2,r)}
${Sa(t,e,c,s*2+1,r)}
${l}`}).join(`
`)},Q$=(e,t=!1,n=!1,r=!1)=>{let o=["x","y","z","w"];return o.map((a,s)=>{let i=`b${e}_${s}`,d=`xa${e}_${s}`,c=o.map(l=>Fr(n,`${d}.${l}`,`(f32(${i}.${l}) * ${at})`)).join(`
`);return`    let ${i} = unpack4xI8(pw${e}.${a});
${Sa(t,e,d,s,r)}
${c}`}).join(`
`)},VB=(e,t=!1,n=!1)=>{let r=["x","y","z","w"];return r.map((o,a)=>{let s=`h${e}_${a}`,i=`x${e}_${a}`;return`    let ${s} = unpack2x16float(pw${e}.${o});
${Sa(!1,e,i,Math.floor(a/2),n)}
${Fr(t,`${i}.${r[a*2%4]}`,`${s}.x`)}
${Fr(t,`${i}.${r[(a*2+1)%4]}`,`${s}.y`)}`}).join(`
`)},HB=(e,t=!1,n=!1)=>{let r=["x","y","z","w"];return r.map((o,a)=>{let s=`b${e}_${a}`,i=`x${e}_${a}`;return`    let ${s} = pw${e}.${o};
${Sa(!1,e,i,Math.floor(a/2),n)}
${Fr(t,`${i}.${r[a*2%4]}`,`bitcast<f32>(${s} << 16u)`)}
${Fr(t,`${i}.${r[(a*2+1)%4]}`,`bitcast<f32>(${s} & 0xFFFF0000u)`)}`}).join(`
`)},YB=(e,t=!1,n=!1)=>{let r=["x","y","z","w"].map(o=>Fr(t,`xf${e}.${o}`,`pw${e}.${o}`)).join(`
`);return`${n?Sa(!1,e,`xf${e}`,0,!0):`    let xf${e} = x[xq${e}];`}
${r}`},X$=(e,t=!1,n=!1,r=!1)=>{let o=["x","y","z","w"];return o.flatMap((a,s)=>o.map((i,d)=>{let c=s*4+d,l=`q${e}_${c}`,u=`d${e}_${c}`,p=`x${e}_${c}_0`,f=`${Sa(t,e,p,c,r)}
${o.map(m=>Fr(n,`${p}.${m}`,`${u}.${m}`)).join(`
`)}`;return`    let ${l} = (pw${e}.${a} >> ${d*8}u) & 255u;
    let ${u} = vec4<f32>(vec4<i32>(vec4<u32>(${l}, ${l} >> 2u, ${l} >> 4u, ${l} >> 6u) & vec4<u32>(3u)) - vec4<i32>(2)) * ${at};
${f}`})).join(`
`)},QB=()=>`
fn linear_i2_word(pwa: vec4<u32>, xqa: u32, wscale_v: f32, initial: f32) -> f32 {
  var acc = initial;
${X$("a")}
  return acc;
}
`,XB=(e,t)=>Array.from({length:t},(n,r)=>`    acc${r} = linear_i2_word(pw${e}, xr${r} + xq${e}, wscale_v, acc${r});`).join(`
`),Bo=(e,t,n=!1,r=!1,o=!1)=>e==="f32"?YB(t,r,o):e==="f16"?VB(t,r,o):e==="bf16"?HB(t,r,o):e==="i4"?Y$(t,n,r,o):e==="i2"?X$(t,n,r,o):Q$(t,n,r,o),U$=(e,t,n)=>Array.from({length:n},(r,o)=>{let a=e==="i4"?`ws${t}`:"wscale_v";return`    acc${o} = linear_${e}_word(pw${t}, xr${o} + xq${t}, ${a}, acc${o});`}).join(`
`),ZB=e=>e==="i2"?QB():e==="f16"||e==="bf16"||e==="f32"?"":`
fn linear_${e}_word(pwa: vec4<u32>, xqa: u32, ${e==="i4"?"wsa":"wscale_v"}: f32, initial: f32) -> f32 {
  var acc = initial;
${e==="i4"?Y$("a"):Q$("a")}
  return acc;
}
`,j$=(e,t,n)=>e==="i4"?U$("i4",t,n):e==="i2"?XB(t,n):U$("i8",t,n),Ss=(e,t,n="col")=>e==="i4"?`
  let scale_base = ${n} * (dims.k >> ${t}u);`:Lt(e,n,"  "),Z$=(e,t,n)=>{Xi(n);let r=Je(e),o=Co(e,t),{cols:a,unroll:s}=n,i=Array.from({length:s},(l,u)=>`${u}`),d=i.map(l=>Oo(e,l,`unit + ${l}u`,o)).join(`
`),c=i.map(l=>Bo(e,l)).join(`
`);return`// karume linear gemv (M=1: out[n] = x[k] \xB7 w\u1D40[n,k] + bias[n], f32${St(e)}, ${a} cols / wg, ${s} words prefetched)
struct Dims {
  m: u32,
  n: u32,
  k: u32,
}
@group(0) @binding(0) var<uniform> dims: Dims;
${Zi(r,e)}

@compute @workgroup_size(${a})
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let col = gid.x;
  // No shared memory and no barrier, so edge workgroups may return early
  if (col >= dims.n) {
    return;
  }
  let units = dims.k / ${r}u;
  let row_base = col * units;${Ss(e,o)}
  var acc = 0.0;
  var unit = 0u;
  // Issue all prefetched weight words **first**, then do the multiply-adds (memory parallelism).
  // Words are still processed in ascending order, so the addition order per output element is the
  // same whatever the prefetch count
  for (; unit + ${s}u <= units; unit = unit + ${s}u) {
${d}
${c}
  }
  // Remainder words (units % ${s} of them) \u2014 walk the same order one word at a time
  for (; unit < units; unit = unit + 1u) {
${Oo(e,"t","unit",o)}
${Bo(e,"t")}
  }
  out[col] = acc + bias[col];
}
`},J$=(e,t,n)=>{q$(n),Lg(e);let r=Je(e),o=Co(e,t),{cols:a,unroll:s,rows:i}=n,d=Array.from({length:s},(g,y)=>`${y}`),c=Array.from({length:i},(g,y)=>y),l=d.map(g=>Oo(e,g,`unit + ${g}u`,o)).join(`
`),u=d.map(g=>j$(e,g,i)).join(`
`),p=c.map(g=>`  let xr${g} = min(row0 + ${g}u, dims.m - 1u) * kq;`).join(`
`),f=c.map(g=>`  var acc${g} = 0.0;`).join(`
`),m=c.map(g=>`  if (row0 + ${g}u < dims.m) {
    out[(row0 + ${g}u) * dims.n + col] = acc${g} + bias[col];
  }`).join(`
`);return`// karume linear gemv rows (M\u22652: out[m,n] = x[m,k] \xB7 w\u1D40[n,k] + bias[n], f32${St(e)}, ${a} cols / wg, ${s} words prefetched, ${i} rows / thread)
struct Dims {
  m: u32,
  n: u32,
  k: u32,
}
@group(0) @binding(0) var<uniform> dims: Dims;
${Zi(r,e)}${ZB(e)}

@compute @workgroup_size(${a})
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let col = gid.x;
  // No shared memory and no barrier, so edge workgroups may return early
  if (col >= dims.n) {
    return;
  }
  let units = dims.k / ${r}u;
  let row_base = col * units;
  // The first row of the row block and the start of x per row (in quads). Rows beyond m re-read the
  // last row (only to keep reads in range; write-back is only inside the row count)
  let kq = dims.k / 4u;
  let row0 = gid.y * ${i}u;
${p}${Ss(e,o)}
${f}
  var unit = 0u;
  // Issue all prefetched weight words **first**, then do the multiply-adds (memory parallelism).
  // Words are still processed in ascending order, so the addition order per output element is the
  // same whatever the prefetch count
  for (; unit + ${s}u <= units; unit = unit + ${s}u) {
${l}
${u}
  }
  // Remainder words (units % ${s} of them) \u2014 walk the same order one word at a time
  for (; unit < units; unit = unit + 1u) {
${Oo(e,"t","unit",o)}
${j$(e,"t",i)}
  }
${m}
}
`},Ji=[2,4,8],fu=(e,t,n,r,o,a)=>{if(!(n<1||n>va))return e.parallelShapes.find(s=>s.storage===t&&s.n===r&&s.k===o&&s.group===a)},Fg=(e,t,n,r,o,a)=>fu(e,t,n,r,o,a)?.lanes,xa=(e,t,n,r,o,a)=>{if(un(o,r)&&!(o<=0||o%Je(t)!==0)){if(t==="i4"){if(a===void 0||a%Je("i4")!==0)return}else if(a!==void 0)return;return Fg(e,t,n,r,o,a)}},ev=(e,t,n,r,o,a)=>{if(Kn(t))return;let s=xa(e,t,n,r,o,a);if(s!==void 0)return fu(e,t,n,r,o,a)?.packedActivations===!0?s:void 0},tv=(e,t,n,r,o,a)=>{let s=xa(e,t,n,r,o,a);if(s===void 0)return;let i=fu(e,t,n,r,o,a);return i?.stagedActivations===!0&&!i.packedActivations?s:void 0},JB=(e,t)=>Ji.findLast(n=>n<=e&&n<=t),nv=(e,t,n,r,o,a)=>{if(n<2||xa(e,t,n,r,o,a)===void 0)return;let i=fu(e,t,n,r,o,a);if(!(i?.rowBlock===void 0||i.packedActivations))return JB(n,i.rowBlock)},xs=(e,t,n)=>`linear_gemv_parallel${Ve(e)}${Vt(t)}:l${n}`,rv=(e,t,n)=>ed(e,t,n,!1),Wg=(e,t,n)=>`${xs(e,t,n)}:static-quantize:v2`,Ug=(e,t,n,r,o,a)=>{if(t<1||t>va)throw new $(`linear static_quantize: supports only m in 1..${va}`);Qi(e,"static-quantize");let s=new Uint32Array(264);return s.set(vs(e,t,n,r,a)),s.set(Dr(t*n,o),4),s},ov=(e,t,n)=>ed(e,t,n,!0),av=":packed-x-i8",sv=(e,t,n)=>`${xs(e,t,n)}${av}`,iv=(e,t,n)=>ed(e,t,n,!1,!0),dv=(e,t,n)=>`${Wg(e,t,n)}${av}`,cv=(e,t,n)=>ed(e,t,n,!0,!0),jg=(e,t,n)=>`${xs(e,t,n)}:staged-x`,lv=(e,t,n)=>ed(e,t,n,!1,!1,!0),uv=e=>{if(!Number.isFinite(e)||e<=0||Math.fround(e)!==e)throw new $(`linear_gemv packed: activation scale ${e} must be positive, finite and exactly representable as f32`);let t=new Float32Array(1);return t[0]=e,new Uint32Array(t.buffer)[0]},pv=(e,t,n,r,o,a)=>{Qi(e,"packed-activation");let s=vs(e,t,n,r,a);return s[3]=uv(o),s},fv=(e,t,n,r,o,a,s)=>{let i=new Uint32Array(268);return i.set(Ug(e,t,n,r,a,s)),i[264]=uv(o),i},eC=()=>`
fn srqWord(index: u32) -> u32 { return dims.srq[index >> 2u][index & 3u]; }
fn quantize(bits: u32) -> u32 {
  if (srqWord(258u) != 0u) { return bits; }
  let magnitude = bits & 0x7fffffffu;
  if (magnitude > 0x7f800000u) { return bits | 0x00400000u; }
  let sign = bits & 0x80000000u;
  let cap = select(127u, 128u, sign != 0u);
${$s("srqWord")}
  let guessed = srqWord(129u + min(c_guess, cap));
  if (!off_guess) { return guessed | sign; }
  var lo = 0u;
${[64,32,16,8,4,2,1].map(e=>`  lo += select(0u, ${e}u, magnitude >= srqWord(lo + ${e}u));`).join(`
`)}
  lo += select(0u, 1u, magnitude >= srqWord(128u));
  let level = min(lo, cap);
  return srqWord(129u + level) | sign;
}
`,tC=(e,t,n,r)=>`  // Edge columns also write a partial sum of 0, so every thread passes the same barriers.
  if (col < dims.n) {
    let units = dims.k / ${Je(e)}u;
    let row_base = col * units;${Ss(e,n)}
    for (var unit = lane; unit < units; unit += ${t}u) {
${Oo(e,"t","unit",n,`wg.y * (dims.k / ${r?16:4}u) + `,r)}
${Bo(e,"t",r,!0)}
    }
  }`,nC=(e,t,n)=>{let r=Je(e),o=r/4,a=t*o;return`  // Edge columns load their share of the staged activation and pass every barrier; their hoisted
  // reads take the last column, and their sums are never stored.
  let units = dims.k / ${r}u;
  let col_read = min(col, dims.n - 1u);
  let row_base = col_read * units;${Ss(e,n,"col_read")}
  let sx_base = lane * ${o}u;
  let chunks = (units + ${t-1}u) / ${t}u;
  for (var chunk = 0u; chunk < chunks; chunk += 1u) {
    // Chunk c stages the activation quads of words c\xB7${t} \u2026 c\xB7${t} + ${t-1}.
    for (var q = lid; q < ${a}u; q += 128u) {
      let v = chunk * ${a}u + q;
      var staged_quad = vec4<f32>(0.0);
      if (v < dims.k / 4u) {
        staged_quad = x[wg.y * (dims.k / 4u) + v];
      }
      sx[${pu("q")}] = staged_quad;
    }
    workgroupBarrier();
    let unit = chunk * ${t}u + lane;
    if (col < dims.n && unit < units) {
${Oo(e,"t","unit",n,"",!1,!1)}
${Bo(e,"t",!1,!0,!0)}
    }
    workgroupBarrier();
  }`},ed=(e,t,n,r,o=!1,a=!1)=>{if(![2,4,8,16,32].includes(n))throw new $("linear_gemv_parallel: invalid lane count");if(a&&(o||r))throw new $("linear_gemv_parallel: staged activations exist for the plain variant only");o&&Qi(e,"packed-activation"),r&&Qi(e,"static-quantize");let s=Je(e),i=Co(e,t);return`// karume linear gemv K parallel (${e}, ${n} lanes/output${o?", packed int8 activations":""}${a?", staged activations":""})
struct Dims {
  m: u32,
  n: u32,
  k: u32,${r?`
  rounding_mask: u32,
  srq: array<vec4<u32>, 65>,`:""}${o?`
  x_scale: f32,`:""}
}
@group(0) @binding(0) var<uniform> dims: Dims;
${Zi(s,e,r,o)}${r?eC():""}
var<workgroup> partial: array<f32, 128>;${a?`
var<workgroup> sx: array<vec4<f32>, ${n*(s/4)}u>;`:""}

@compute @workgroup_size(128)
fn main(@builtin(local_invocation_index) lid: u32, @builtin(workgroup_id) wg: vec3<u32>) {
  let lane = lid % ${n}u;
  let col = wg.x * ${128/n}u + lid / ${n}u;
  var acc = 0.0;
${a?nC(e,n,i):tC(e,n,i,o)}
  partial[lid] = acc;
  workgroupBarrier();
  for (var width = ${n/2}u; width > 0u; width /= 2u) {
    if (lane < width) {
      partial[lid] = partial[lid] + partial[lid + width];
    }
    workgroupBarrier();
  }
  if (col < dims.n && lane == 0u) {
    out[wg.y * dims.n + col] = ${r?"quantize(bitcast<u32>(partial[lid] + bias[col]) ^ dims.rounding_mask)":"partial[lid] + bias[col]"};
  }
}
`},mv=16384,zg=(e,t,n)=>(e==="i2"||e==="i4"||e==="i8")&&Ji.includes(n)&&$t(128*n*4)+$t(t*(Je(e)/4)*n*16)<=mv,gv=(e,t,n,r)=>`${jg(e,t,n)}:r${r}`,rC=(e,t,n)=>{let r=Array.from({length:t},(a,s)=>s),o=(a,s,i)=>`    let ${a} = sx[${pu(`${s*n}u + sx_base + ${i}u`)}];`;return e==="i4"?br.map((a,s)=>{let i=`bt_${s}`,d=br.flatMap((l,u)=>[`    let dt_${s}_${u*2} = (${uu(`${i}.${l} & 0xFu`)} * wst);`,`    let dt_${s}_${u*2+1} = (${uu(`${i}.${l} >> 4u`)} * wst);`]).join(`
`),c=r.map(l=>{let u=`xat_${s}_${l}`,p=`xbt_${s}_${l}`,f=Array.from({length:8},(m,g)=>`    acc${l} = fma(${g<4?u:p}.${br[g%4]}, dt_${s}_${g}, acc${l});`).join(`
`);return`${o(u,l,s*2)}
${o(p,l,s*2+1)}
${f}`}).join(`
`);return`    let ${i} = unpack4xU8(pwt.${a});
${d}
${c}`}).join(`
`):e==="i8"?br.map((a,s)=>{let i=`bt_${s}`,d=br.map((l,u)=>`    let dt_${s}_${u} = (f32(${i}.${l}) * ${at});`).join(`
`),c=r.map(l=>{let u=`xat_${s}_${l}`,p=br.map((f,m)=>`    acc${l} = fma(${u}.${f}, dt_${s}_${m}, acc${l});`).join(`
`);return`${o(u,l,s)}
${p}`}).join(`
`);return`    let ${i} = unpack4xI8(pwt.${a});
${d}
${c}`}).join(`
`):br.flatMap((a,s)=>br.map((i,d)=>{let c=s*4+d,l=`qt_${c}`,u=`dt_${c}`,p=r.map(f=>{let m=`xt_${c}_${f}`,g=br.map(y=>`    acc${f} = fma(${m}.${y}, ${u}.${y}, acc${f});`).join(`
`);return`${o(m,f,c)}
${g}`}).join(`
`);return`    let ${l} = (pwt.${a} >> ${d*8}u) & 255u;
    let ${u} = vec4<f32>(vec4<i32>(vec4<u32>(${l}, ${l} >> 2u, ${l} >> 4u, ${l} >> 6u) & vec4<u32>(3u)) - vec4<i32>(2)) * ${at};
${p}`})).join(`
`)},hv=(e,t,n,r)=>{if(![2,4,8,16,32].includes(n))throw new $("linear_gemv_parallel: invalid lane count");if(e!=="i2"&&e!=="i4"&&e!=="i8")throw new $(`linear_gemv_parallel: no row block for ${e} storage`);if(!zg(e,n,r))throw new $(`linear_gemv_parallel: no row block of ${r} rows for ${e} at ${n} lanes (rows are ${Ji.join(" / ")}, and the staged activations and partial sums fit ${mv} B of workgroup storage)`);let o=Je(e),a=Co(e,t),s=o/4,i=n*s,d=Array.from({length:r},(l,u)=>u),c=(l,u)=>`partial[${l===0?"":`${l*128}u + `}${u}]`;return`// karume linear gemv K parallel rows (${e}, ${n} lanes/output, ${r} rows / thread, staged activations)
struct Dims {
  m: u32,
  n: u32,
  k: u32,
}
@group(0) @binding(0) var<uniform> dims: Dims;
${Zi(o,e)}
var<workgroup> partial: array<f32, ${128*r}>;
var<workgroup> sx: array<vec4<f32>, ${i*r}u>;

@compute @workgroup_size(128)
fn main(@builtin(local_invocation_index) lid: u32, @builtin(workgroup_id) wg: vec3<u32>) {
  let lane = lid % ${n}u;
  let col = wg.x * ${128/n}u + lid / ${n}u;
  // The first row of the row block and the start of x per row (in quads). Rows beyond m re-read the
  // last row (only to keep reads in range; write-back is only inside the row count)
  let kq = dims.k / 4u;
  let row0 = wg.y * ${r}u;
${d.map(l=>`  let xr${l} = min(row0 + ${l}u, dims.m - 1u) * kq;`).join(`
`)}
${d.map(l=>`  var acc${l} = 0.0;`).join(`
`)}
  // Edge columns load their share of the staged activation and pass every barrier; their hoisted
  // reads take the last column, and their sums are never stored.
  let units = dims.k / ${o}u;
  let col_read = min(col, dims.n - 1u);
  let row_base = col_read * units;${Ss(e,a,"col_read")}
  let sx_base = lane * ${s}u;
  let chunks = (units + ${n-1}u) / ${n}u;
  for (var chunk = 0u; chunk < chunks; chunk += 1u) {
    // Chunk c stages, per row, the activation quads of words c\xB7${n} \u2026 c\xB7${n} + ${n-1}.
    for (var q = lid; q < ${i}u; q += 128u) {
      let v = chunk * ${i}u + q;
${d.map(l=>`      var staged_quad${l} = vec4<f32>(0.0);
      if (v < kq) {
        staged_quad${l} = x[xr${l} + v];
      }
      sx[${pu(`${l*i}u + q`)}] = staged_quad${l};`).join(`
`)}
    }
    workgroupBarrier();
    let unit = chunk * ${n}u + lane;
    if (col < dims.n && unit < units) {
${Oo(e,"t","unit",a,"",!1,!1)}
${rC(e,r,i)}
    }
    workgroupBarrier();
  }
${d.map(l=>`  ${c(l,"lid")} = acc${l};`).join(`
`)}
  workgroupBarrier();
  for (var width = ${n/2}u; width > 0u; width /= 2u) {
    if (lane < width) {
${d.map(l=>`      ${c(l,"lid")} = ${c(l,"lid")} + ${c(l,"lid + width")};`).join(`
`)}
    }
    workgroupBarrier();
  }
  if (col < dims.n && lane == 0u) {
${d.map(l=>`    if (row0 + ${l}u < dims.m) {
      out[(row0 + ${l}u) * dims.n + col] = ${c(l,"lid")} + bias[col];
    }`).join(`
`)}
  }
}
`},yv=(e,t,n)=>`${xs(e,t,n)}:subgroup32`,bv=(e,t,n)=>{if(![2,4,8,16,32].includes(n))throw new $("linear_gemv_parallel: invalid lane count");Qi(e,"subgroup");let r=Je(e),o=Co(e,t);return`enable subgroups, subgroup_size_control;
// karume linear gemv K subgroup32 (${e}, ${n} lanes/output)
struct Dims {
  m: u32,
  n: u32,
  k: u32,
}
@group(0) @binding(0) var<uniform> dims: Dims;
${Zi(r,e)}

@compute @workgroup_size(128) @subgroup_size(32)
fn main(
  @builtin(subgroup_invocation_id) sub: u32,
  @builtin(subgroup_id) sg: u32,
  @builtin(workgroup_id) wg: vec3<u32>,
) {
  let lane = sub % ${n}u;
  let col = wg.x * ${128/n}u + sg * ${32/n}u + sub / ${n}u;
  var acc = 0.0;
  // All lanes of edge columns also take part in the shuffle. No layout of local ID vs subgroup ID
  // is assumed.
  if (col < dims.n) {
    let units = dims.k / ${r}u;
    let row_base = col * units;${Ss(e,o)}
    for (var unit = lane; unit < units; unit += ${n}u) {
${Oo(e,"t","unit",o,"wg.y * (dims.k / 4u) + ")}
${Bo(e,"t",!1,!0)}
    }
  }
  for (var width = ${n/2}u; width > 0u; width /= 2u) {
    let other = subgroupShuffleXor(acc, width);
    if (lane < width) { acc = acc + other; }
  }
  if (col < dims.n && lane == 0u) {
    out[wg.y * dims.n + col] = acc + bias[col];
  }
}
`};var oC=["gemm","attention","conv2d","i8a8-linear","i8a8-attention","i8a8-conv3d"],aC=e=>{if(e.length<2)return`names ${e.length} adapter${e.length===1?"":"s"} (a shared table is derived from two or more)`;let t=new Map;for(let[n,{description:r}]of e.entries()){if(r==="")return`[${n}] has no description (a shared table tells its devices apart by their descriptions)`;let o=t.get(r);if(o!==void 0)return`[${o}] and [${n}] are one device (both ${JSON.stringify(r)} \u2014 a shared table tells its devices apart by their descriptions and names each once)`;t.set(r,n)}},Rv={sequential:{variant:{cols:32,unroll:4},shapes:[{storage:"bf16",n:8960,k:1536,variant:{cols:16,unroll:8}},{storage:"bf16",n:2048,k:1536,variant:{cols:16,unroll:16}},{storage:"bf16",n:256,k:1536,variant:{cols:16,unroll:16}},{storage:"bf16",n:1536,k:2048,variant:{cols:16,unroll:8}},{storage:"bf16",n:6144,k:1536,variant:{cols:16,unroll:8}},{storage:"bf16",n:1536,k:6144,variant:{cols:16,unroll:16}},{storage:"bf16",n:1536,k:256,variant:{cols:32,unroll:16}},{storage:"bf16",n:4096,k:1536,variant:{cols:16,unroll:8}},{storage:"bf16",n:512,k:1536,variant:{cols:16,unroll:16}},{storage:"bf16",n:1536,k:4096,variant:{cols:16,unroll:16}},{storage:"bf16",n:12288,k:1536,variant:{cols:16,unroll:8}},{storage:"bf16",n:1536,k:12288,variant:{cols:16,unroll:16}},{storage:"bf16",n:10752,k:2560,variant:{cols:16,unroll:8}},{storage:"bf16",n:2048,k:2560,variant:{cols:16,unroll:8}},{storage:"bf16",n:512,k:2560,variant:{cols:16,unroll:16}},{storage:"bf16",n:256,k:2560,variant:{cols:16,unroll:16}},{storage:"bf16",n:2560,k:2048,variant:{cols:16,unroll:8}},{storage:"bf16",n:2560,k:10240,variant:{cols:16,unroll:8}},{storage:"bf16",n:2560,k:256,variant:{cols:16,unroll:16}},{storage:"bf16",n:4096,k:2560,variant:{cols:16,unroll:8}},{storage:"bf16",n:1024,k:2560,variant:{cols:16,unroll:16}},{storage:"bf16",n:2560,k:4096,variant:{cols:16,unroll:8}}]},rowsThreadTarget:16384,parallelShapes:[{storage:"i4",n:8960,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:2048,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:256,k:1536,group:32,lanes:32,packedActivations:!1,rowBlock:2},{storage:"i4",n:1536,k:2048,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:6144,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:1536,k:6144,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:1536,k:256,group:32,lanes:4,packedActivations:!1},{storage:"i4",n:4096,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:512,k:1536,group:32,lanes:32,packedActivations:!1},{storage:"i4",n:1536,k:4096,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:12288,k:1536,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:1536,k:12288,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i8",n:262144,k:1536,lanes:16,packedActivations:!1},{storage:"i4",n:2048,k:1536,group:512,lanes:4,packedActivations:!1},{storage:"i4",n:256,k:1536,group:512,lanes:32,packedActivations:!1},{storage:"i4",n:1536,k:2048,group:2048,lanes:32,packedActivations:!0},{storage:"i4",n:6144,k:1536,group:512,lanes:4,packedActivations:!1},{storage:"i4",n:1536,k:6144,group:2048,lanes:32,packedActivations:!0},{storage:"i8",n:256,k:1536,lanes:32,packedActivations:!1},{storage:"i8",n:1536,k:256,lanes:4,packedActivations:!1},{storage:"i4",n:4096,k:1536,group:512,lanes:4,packedActivations:!1},{storage:"i4",n:512,k:1536,group:512,lanes:32,packedActivations:!1},{storage:"i4",n:1536,k:4096,group:4096,lanes:32,packedActivations:!0},{storage:"i2",n:12288,k:1536,lanes:2,packedActivations:!1},{storage:"i2",n:1536,k:12288,lanes:32,packedActivations:!0},{storage:"i4",n:10752,k:2560,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:2048,k:2560,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:512,k:2560,group:32,lanes:32,packedActivations:!1},{storage:"i4",n:256,k:2560,group:32,lanes:32,packedActivations:!1},{storage:"i4",n:2560,k:2048,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:10240,k:2560,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:2560,k:10240,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:2560,k:256,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:4096,k:2560,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:1024,k:2560,group:32,lanes:32,packedActivations:!1,rowBlock:2},{storage:"i4",n:2560,k:4096,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i8",n:262144,k:2560,lanes:16,packedActivations:!1},{storage:"i4",n:2048,k:2560,group:512,lanes:4,packedActivations:!1},{storage:"i4",n:512,k:2560,group:512,lanes:32,packedActivations:!1},{storage:"i4",n:2560,k:2048,group:2048,lanes:32,packedActivations:!0},{storage:"i4",n:10240,k:2560,group:512,lanes:4,packedActivations:!1},{storage:"i4",n:2560,k:10240,group:2048,lanes:32,packedActivations:!0},{storage:"i8",n:256,k:2560,lanes:32,packedActivations:!1},{storage:"i8",n:2560,k:256,lanes:4,packedActivations:!1},{storage:"i4",n:4096,k:2560,group:512,lanes:4,packedActivations:!1},{storage:"i4",n:1024,k:2560,group:512,lanes:32,packedActivations:!1},{storage:"i4",n:2560,k:4096,group:4096,lanes:32,packedActivations:!0},{storage:"i4",n:256,k:3072,group:32,lanes:32,packedActivations:!1},{storage:"i4",n:256,k:1024,group:32,lanes:32,packedActivations:!1},{storage:"i4",n:15360,k:3840,group:32,lanes:4,packedActivations:!1},{storage:"i4",n:8192,k:3840,group:32,lanes:4,packedActivations:!1},{storage:"i4",n:4096,k:3840,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:2048,k:3840,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:512,k:3840,group:32,lanes:32,packedActivations:!1,rowBlock:2},{storage:"i4",n:3840,k:4096,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:3840,k:8192,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:3840,k:15360,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:262144,k:3840,group:32,lanes:16,packedActivations:!1},{storage:"i4",n:1024,k:7680,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:1024,k:4096,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:1024,k:8192,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:8192,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:4},{storage:"i4",n:4096,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:2048,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:2112,k:2816,group:32,lanes:4,packedActivations:!1,rowBlock:2},{storage:"i4",n:1024,k:2816,group:32,lanes:32,packedActivations:!1},{storage:"i4",n:128,k:2816,group:32,lanes:32,packedActivations:!1},{storage:"i4",n:2816,k:4096,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:2816,k:8192,group:32,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"i4",n:2816,k:2112,group:32,lanes:32,packedActivations:!1,stagedActivations:!0,rowBlock:2},{storage:"i4",n:262144,k:2816,group:32,lanes:4,packedActivations:!1},{storage:"bf16",n:2048,k:1536,lanes:16,packedActivations:!1},{storage:"bf16",n:256,k:1536,lanes:32,packedActivations:!1},{storage:"bf16",n:6144,k:1536,lanes:8,packedActivations:!1},{storage:"bf16",n:1536,k:6144,lanes:16,packedActivations:!1},{storage:"bf16",n:1536,k:256,lanes:8,packedActivations:!1},{storage:"bf16",n:4096,k:1536,lanes:8,packedActivations:!1},{storage:"bf16",n:512,k:1536,lanes:16,packedActivations:!1},{storage:"bf16",n:1536,k:4096,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"bf16",n:1536,k:12288,lanes:16,packedActivations:!1},{storage:"bf16",n:2048,k:2560,lanes:32,packedActivations:!1,stagedActivations:!0},{storage:"bf16",n:512,k:2560,lanes:32,packedActivations:!1},{storage:"bf16",n:256,k:2560,lanes:32,packedActivations:!1},{storage:"bf16",n:2560,k:2048,lanes:8,packedActivations:!1},{storage:"bf16",n:2560,k:10240,lanes:16,packedActivations:!1},{storage:"bf16",n:4096,k:2560,lanes:8,packedActivations:!1},{storage:"bf16",n:1024,k:2560,lanes:16,packedActivations:!1},{storage:"bf16",n:2560,k:4096,lanes:16,packedActivations:!1}]},_a={id:"default",match:{},gemmRows:Wi,attention:{qk:ko(),pv:ko()},conv2d:{rows64:Ht(Bt),rows32:Ht(ya)},i8a8:{linear:[{maxRows:Number.POSITIVE_INFINITY,geometry:Ft("linear")}],attentionQk:Ft("attention_qk"),attentionPv:Ft("attention_pv"),conv3d:Ft("conv3d")},linearGemv:Rv},yu=e=>({...e,linearGemv:e.linearGemv??Rv}),Pv=(e,t,n,r)=>{if(!Array.isArray(e))throw new $(`${n}: ${t} is not an array`);if(e.length===0)throw new $(`${n}: ${t} is empty (no geometry matches any row count)`);e.forEach((o,a)=>{if(a===e.length-1){if(o.maxRows!==Number.POSITIVE_INFINITY)throw new $(`${n}: the last maxRows of ${t} must be Infinity (${o.maxRows} \u2014 no rule covers a larger M)`)}else{E(`${n}: ${t}[${a}]`,{maxRows:o.maxRows});let i=e[a+1].maxRows;if(!(o.maxRows<i))throw new $(`${n}: maxRows of ${t} is not strictly increasing ([${a}] ${o.maxRows} \u2192 [${a+1}] ${i} \u2014 no row count is left for the later rule)`)}r(o.geometry,`${n}: ${t}[${a}]`)})},Ev=(e,t)=>Pv(e,"gemmRows",t,cs),Ov=(e,t)=>Pv(e,"i8a8.linear",t,yr),Bv=(e,t)=>e.find(n=>t<=n.maxRows)??e[e.length-1],Me=(e,t,n)=>{if(typeof e!="object"||e===null||Array.isArray(e))throw new $(`${t}: ${n} is not an object`);return{...e}},To=(e,t,n)=>{if(typeof e=="string")return e;throw new $(`${t}: ${n} is not a string (${e===void 0?"missing":typeof e})`)},mu=(e,t,n)=>e===void 0?void 0:To(e,t,n),nd=(e,t,n)=>{let r=[];for(let o=0;o<e.length;o+=1){if(!(o in e))throw new $(`${t}: ${n}[${o}] is missing (a hole in a sparse array)`);r.push(e[o])}return r},td=(e,t,n,r)=>{if(typeof e=="number")return e;throw new $(`${t}: ${n}: geometry ${r} must be a positive integer (${String(e)})`)},sC=(e,t,n)=>{if(e==="tb-un"||e==="tas-tb-un")return e;throw new $(`${t}: ${n}: geometry form must be "tb-un", "tas-tb-un" or absent (${JSON.stringify(e)})`)},iC=(e,t,n)=>{if(e==="counter")return e;throw new $(`${t}: ${n}: geometry decode must be "counter" or absent (${JSON.stringify(e)})`)},hu=(e,t,n)=>{let{regM:r,regN:o,wgX:a,wgY:s,form:i,decode:d}=Me(e,t,n);return{regM:td(r,t,n,"regM"),regN:td(o,t,n,"regN"),wgX:td(a,t,n,"wgX"),wgY:td(s,t,n,"wgY"),...i===void 0?{}:{form:sC(i,t,n)},...d===void 0?{}:{decode:iC(d,t,n)}}},qg=(e,t,n,r)=>{if(e.form!==void 0&&!r.form)throw new $(`${t}: ${n}: the skeleton form is taken only by linear / matmul / bmm and conv2d (form ${JSON.stringify(e.form)} \u2014 the fused attention kernels keep the original form)`);if(e.decode!==void 0&&!r.decode)throw new $(`${t}: ${n}: the counter decode is conv2d's alone (decode ${JSON.stringify(e.decode)})`)},dC=(e,t,n)=>{if(e==="vec4")return e;throw new $(`${t}: ${n}: geometry skeleton must be "vec4" or absent (${JSON.stringify(e)})`)},wv=(e,t,n)=>{let{tileK:r,skeleton:o}=Me(e,t,n),a={...hu(e,t,n),tileK:td(r,t,n,"tileK")};return o===void 0?a:{...a,skeleton:dC(o,t,n)}},kv=(e,t,n,r)=>{if(!Array.isArray(e))throw new $(`${t}: ${n} is not an array`);return nd(e,t,n).map((o,a)=>{let s=Me(o,t,`${n}[${a}]`);if(typeof s.maxRows!="number")throw new $(`${t}: maxRows of ${n}[${a}] is not a number`);return{maxRows:s.maxRows,geometry:r(s.geometry,`${n}[${a}].geometry`)}})},_s=(e,t,n)=>{if(typeof e!="number"||!Number.isInteger(e)||e<1||e>4294967295)throw new $(`${t}: gemmGrid.${n} must be a positive integer (${String(e)})`);return e},Cv=(e,t)=>{let{ladder:n}=e;if(!Array.isArray(n))throw new $(`${t}: gemmGrid.ladder is not an array`);if(n.length<2)throw new $(`${t}: gemmGrid.ladder has ${n.length} tile${n.length===1?"":"s"} (the rule walks down two or more)`);if(n.forEach((r,o)=>{let a=`gemmGrid.ladder[${o}]`;if(qg(r,t,a,{form:!0,decode:!1}),cs(r,`${t}: ${a}`),o===0)return;let s=n[o-1],i=Y(r)*Q(r),d=Y(s)*Q(s);if(!(i<d))throw new $(`${t}: gemmGrid.ladder is not in strictly decreasing tile area ([${o-1}] ${Y(s)}x${Q(s)} \u2192 [${o}] ${Y(r)}x${Q(r)} \u2014 the walk would never reach a later tile)`)}),_s(e.keepLargest.minWorkgroups,t,"keepLargest.minWorkgroups"),_s(e.keepLargest.minK,t,"keepLargest.minK"),_s(e.minWorkgroups,t,"minWorkgroups"),!Number.isFinite(e.maxPadding)||e.maxPadding<1)throw new $(`${t}: gemmGrid.maxPadding must be a finite number of at least 1 (${String(e.maxPadding)} \u2014 no tile covers less than the output)`)},cC=(e,t)=>{let n=Me(e,t,"gemmGrid");if(!Array.isArray(n.ladder))throw new $(`${t}: gemmGrid.ladder is not an array`);let r=nd(n.ladder,t,"gemmGrid.ladder").map((a,s)=>hu(a,t,`gemmGrid.ladder[${s}]`)),o=Me(n.keepLargest,t,"gemmGrid.keepLargest");if(typeof n.maxPadding!="number")throw new $(`${t}: gemmGrid.maxPadding is not a number (${n.maxPadding===void 0?"missing":typeof n.maxPadding})`);return{ladder:r,keepLargest:{minWorkgroups:_s(o.minWorkgroups,t,"keepLargest.minWorkgroups"),minK:_s(o.minK,t,"keepLargest.minK")},minWorkgroups:_s(n.minWorkgroups,t,"minWorkgroups"),maxPadding:n.maxPadding}},lC=(e,t)=>{let n=Me(e,t,"provenance"),r=(a,s)=>{let i=Me(a,t,s);return{vendor:To(i.vendor,t,`${s}.vendor`),architecture:To(i.architecture,t,`${s}.architecture`),device:To(i.device,t,`${s}.device`),description:To(i.description,t,`${s}.description`)}};if(n.adapters===void 0)r(n.adapter,"provenance.adapter");else{if(n.adapter!==void 0)throw new $(`${t}: provenance has both adapter and adapters (a table is measured on one adapter or shared by several, not both)`);if(!Array.isArray(n.adapters))throw new $(`${t}: provenance.adapters is not an array`);let a=nd(n.adapters,t,"provenance.adapters").map((i,d)=>r(i,`provenance.adapters[${d}]`)),s=aC(a);if(s!==void 0)throw new $(`${t}: provenance.adapters ${s}`)}let o=Me(n.families,t,"provenance.families");for(let a of oC)o[a]!==void 0&&uC(o[a],t,`provenance.families.${a}`);n.attentionBench!==void 0&&pC(n.attentionBench,t)},uC=(e,t,n)=>{let r=Me(e,t,n);for(let a of["sweep","sha256","date","candidateSet","kernels","caseSet"])To(r[a],t,`${n}.${a}`);if(r.userAgent===void 0)return;if(!Array.isArray(r.userAgent))throw new $(`${t}: ${n}.userAgent is not an array`);nd(r.userAgent,t,`${n}.userAgent`).forEach((a,s)=>To(a,t,`${n}.userAgent[${s}]`))},pC=(e,t)=>{let n=Me(e,t,"provenance.attentionBench");for(let r of["records","sha256","date","shapes"])To(n[r],t,`provenance.attentionBench.${r}`);mu(n.kernels,t,"provenance.attentionBench.kernels")},fC=(e,t)=>{let{keyWords:n}=Me(e,t,"attentionOnline");if(n!=="tiled")throw new $(`${t}: attentionOnline.keyWords must be "tiled" (${JSON.stringify(n)} \u2014 omit the field for the form N gives)`)},mC=["f32","f16","bf16","i8","i4","i2"],$v=["i2","i4","i8","bf16","f16","f32"],vv=[2,4,8,16,32],As=(e,t,n)=>{if(!(typeof e=="number"&&Number.isSafeInteger(e)&&e>=1))throw new $(`${t}: ${n} must be a positive integer (${String(e)})`)},gu=(e,t,n,r)=>{if(!e.some(o=>o===t))throw new $(`${n}: ${r} must be one of ${e.join(" / ")} (${JSON.stringify(t)})`)},Sv=(e,t,n)=>{if(!Array.isArray(e))throw new $(`${t}: ${n} is not an array`);return nd(e,t,n)},Tv=(e,t,n)=>{let{cols:r,unroll:o}=Me(e,t,n);if(typeof r!="number"||typeof o!="number")throw new $(`${t}: ${n}: cols and unroll must be numbers`);Xi({cols:r,unroll:o},`${t}: ${n}`)},gC=(e,t,n)=>{let{storage:r,n:o,k:a,variant:s}=Me(e,t,n);gu(mC,r,t,`${n}.storage`),As(o,t,`${n}.n`),As(a,t,`${n}.k`),Tv(s,t,`${n}.variant`)},hC=(e,t,n)=>{let{storage:r,n:o,k:a,group:s,lanes:i,packedActivations:d,stagedActivations:c,rowBlock:l}=Me(e,t,n);if(gu($v,r,t,`${n}.storage`),As(o,t,`${n}.n`),As(a,t,`${n}.k`),s!==void 0&&As(s,t,`${n}.group`),gu(vv,i,t,`${n}.lanes`),typeof d!="boolean")throw new $(`${t}: ${n}.packedActivations is not a boolean`);if(c!==void 0&&c!==!0)throw new $(`${t}: ${n}.stagedActivations must be true or absent (${JSON.stringify(c)})`);let u=$v.find(f=>f===r);if(u!==void 0&&Kn(u)&&(s!==void 0||d))throw new $(`${t}: ${n}: a row of ${String(r)} storage takes no group and no packedActivations`);if(l===void 0)return;if(gu(Ji,l,t,`${n}.rowBlock`),d)throw new $(`${t}: ${n}.rowBlock is set on a row that takes packed activations (the row-blocked kernel reads f32 activations)`);if(u!==void 0&&Kn(u))throw new $(`${t}: ${n}.rowBlock is set on a row of ${u} storage (the row-blocked kernel exists for i2 / i4 / i8 storage)`);let p=vv.find(f=>f===i);if(u===void 0||p===void 0||typeof l!="number"||!zg(u,p,l))throw new $(`${t}: ${n}.rowBlock ${JSON.stringify(l)} has no kernel for ${JSON.stringify(r)} at ${JSON.stringify(i)} lanes (its staged activations exceed the workgroup storage)`)},yC=(e,t)=>{let{sequential:n,rowsThreadTarget:r,parallelShapes:o}=Me(e,t,"linearGemv"),{variant:a,shapes:s}=Me(n,t,"linearGemv.sequential");Tv(a,t,"linearGemv.sequential.variant"),Sv(s,t,"linearGemv.sequential.shapes").forEach((i,d)=>gC(i,t,`linearGemv.sequential.shapes[${d}]`)),As(r,t,"linearGemv.rowsThreadTarget"),Sv(o,t,"linearGemv.parallelShapes").forEach((i,d)=>hC(i,t,`linearGemv.parallelShapes[${d}]`))},Kg=e=>{let t=Me(e,"Geometry profile","table"),{id:n}=t;if(typeof n!="string")throw new $(`Geometry profile: id is not a string (${typeof n})`);if(n.length===0)throw new $("Geometry profile: id is empty (diagnostics could not name the selected table)");let r=`Geometry profile '${n}'`;if(t.match!==void 0){let i=Me(t.match,r,"match"),d=mu(i.vendor,r,"match.vendor"),c=mu(i.architecture,r,"match.architecture"),l=mu(i.description,r,"match.description");if(d===""||c===""||l==="")throw new $(`${r}: match vendor / architecture / description must not be an empty string (omit a field that is not specified)`);if(c!==void 0&&d===void 0)throw new $(`${r}: match architecture must be given together with vendor`);if(l!==void 0&&(d===void 0||c===void 0))throw new $(`${r}: match description must be given together with both vendor and architecture`)}Ev(kv(t.gemmRows,r,"gemmRows",(i,d)=>{let c=hu(i,r,d);return qg(c,r,d,{form:!0,decode:!1}),c}),r);let o=Me(t.attention,r,"attention"),a=Me(t.conv2d,r,"conv2d");for(let[i,d,c]of[["attention.qk",o.qk,!1],["attention.pv",o.pv,!1],["conv2d.rows64",a.rows64,!0],["conv2d.rows32",a.rows32,!0]]){let l=hu(d,r,i);qg(l,r,i,{form:c,decode:c}),cs(l,`${r}: ${i}`)}let s=Me(t.i8a8,r,"i8a8");Ov(kv(s.linear,r,"i8a8.linear",(i,d)=>wv(i,r,d)),r);for(let[i,d]of[["i8a8.attentionQk",s.attentionQk],["i8a8.attentionPv",s.attentionPv],["i8a8.conv3d",s.conv3d]])yr(wv(d,r,i),`${r}: ${i}`);t.attentionOnline!==void 0&&fC(t.attentionOnline,r),t.linearGemv!==void 0&&yC(t.linearGemv,r),t.gemmGrid!==void 0&&Cv(cC(t.gemmGrid,r),r),t.provenance!==void 0&&lC(t.provenance,r)},bC=e=>`regM=${e.regM} regN=${e.regN} wgX=${e.wgX} wgY=${e.wgY}${"tileK"in e?` tileK=${e.tileK}`:""}`,Iv=(e,t)=>{let n=[],r=(s,i,d)=>{let c=(l,u,p)=>{u>t[p]&&n.push(`${s} (${bC(i)}): ${l} ${u} exceeds ${p} ${t[p]}`)};c("thread count wgX \xD7 wgY",i.wgX*i.wgY,"maxComputeInvocationsPerWorkgroup"),c("wgX",i.wgX,"maxComputeWorkgroupSizeX"),c("wgY",i.wgY,"maxComputeWorkgroupSizeY"),c("shared memory (bytes)",d,"maxComputeWorkgroupStorageSize")},o=(s,i)=>r(s,i,su(i,"f32")),a=(s,i)=>r(s,i,R$(i));if(e.gemmRows.forEach((s,i)=>o(`gemmRows[${i}]`,s.geometry)),e.gemmGrid?.ladder.forEach((s,i)=>o(`gemmGrid.ladder[${i}]`,s)),o("attention.qk",e.attention.qk),o("attention.pv",e.attention.pv),o("conv2d.rows64",e.conv2d.rows64),o("conv2d.rows32",e.conv2d.rows32),e.i8a8.linear.forEach((s,i)=>a(`i8a8.linear[${i}]`,s.geometry)),a("i8a8.attentionQk",e.i8a8.attentionQk),a("i8a8.attentionPv",e.i8a8.attentionPv),a("i8a8.conv3d",e.i8a8.conv3d),n.length>0)throw new $(`Geometry profile '${e.id}': geometry exceeds the device limits (${n.join(" / ")})`)},Nv=(e,t=Yi)=>{let n=new Set([_a.id]),r=new Set;for(let d of t){if(Kg(d),n.has(d.id))throw new $(`Geometry profile '${d.id}': duplicate id (diagnostics could not name the table)`);if(n.add(d.id),d.match===void 0)continue;let{vendor:c,architecture:l,description:u}=d.match;if(c===void 0)throw new $(`Geometry profile '${d.id}': match is empty (only the default profile matches every adapter \u2014 an injection-only table omits match)`);let p=JSON.stringify([c,l??null,u??null]);if(r.has(p))throw new $(`Geometry profile '${d.id}': match (vendor=${c} / architecture=${l??"(unspecified)"} / description=${u??"(unspecified)"}) is the same as another profile's (two tables would match at the same rank)`);r.add(p)}let o=e.description===""?void 0:e.description,a=o===void 0?void 0:t.find(d=>d.match?.vendor===e.vendor&&d.match.architecture===e.architecture&&d.match.description===o);if(a!==void 0)return a;let s=t.find(d=>d.match?.vendor===e.vendor&&d.match.architecture!==void 0&&d.match.architecture===e.architecture&&d.match.description===void 0);return s!==void 0?s:t.find(d=>d.match?.vendor===e.vendor&&d.match.architecture===void 0)??_a},xv=(e,t)=>(E("Geometry selection",{"row count M":t}),Ev(e.gemmRows,`Geometry profile '${e.id}'`),Bv(e.gemmRows,t).geometry),_v=(e,t)=>Math.ceil(t.n/Q(e))*Math.ceil(t.m/Y(e))*t.batch;var Av=(e,t,n)=>{let r=Y(e),o=Q(e);return Math.ceil(t.n/o)*o*Math.ceil(t.m/r)*r<=n*t.m*t.n},wC=(e,t)=>{let[n]=e.ladder;if(t.k>=e.keepLargest.minK&&_v(n,t)>=e.keepLargest.minWorkgroups&&Av(n,t,e.maxPadding))return 0;for(let r=1;r<e.ladder.length;r+=1){let o=e.ladder[r];if(_v(o,t)>=e.minWorkgroups&&Av(o,t,e.maxPadding))return r}return e.ladder.length-1},rd=(e,t)=>{let n=e.gemmGrid;return n===void 0||(E("Geometry selection",{"row count M":t.m,"column count N":t.n,"reduction length K":t.k,batch:t.batch}),Cv(n,`Geometry profile '${e.id}'`),t.m===0||t.n===0||t.k===0||t.batch===0)?xv(e,t.m):n.ladder[wC(n,t)]},Gv=(e,t)=>(E("Geometry selection",{"row count M":t}),Ov(e.i8a8.linear,`Geometry profile '${e.id}'`),Bv(e.i8a8.linear,t).geometry),Mv=(e,t)=>{if(t===Bt)return e.conv2d.rows64;if(t===ya)return e.conv2d.rows32;throw new $(`Geometry profile '${e.id}': no class matches conv2d m tile ${t} (only ${Bt} / ${ya})`)};var Rs=class extends Error{name="GpuUnavailableError"},od=class extends Error{name="GpuLimitError"},_t=class extends Error{name="GpuFeatureError"},Hg=["maxBufferSize","maxStorageBufferBindingSize","maxUniformBufferBindingSize","maxStorageBuffersPerShaderStage","maxUniformBuffersPerShaderStage","maxComputeWorkgroupStorageSize","maxComputeInvocationsPerWorkgroup","maxComputeWorkgroupSizeX","maxComputeWorkgroupSizeY","maxComputeWorkgroupSizeZ","maxComputeWorkgroupsPerDimension"],Yg=(e,t={})=>{let n=Math.min(e.maxBufferSize,t.maxBufferSize??1/0),r={maxBufferSize:n,maxStorageBufferBindingSize:Math.min(e.maxStorageBufferBindingSize,n),maxUniformBufferBindingSize:e.maxUniformBufferBindingSize,maxStorageBuffersPerShaderStage:e.maxStorageBuffersPerShaderStage,maxUniformBuffersPerShaderStage:e.maxUniformBuffersPerShaderStage,maxComputeWorkgroupStorageSize:e.maxComputeWorkgroupStorageSize,maxComputeInvocationsPerWorkgroup:e.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:e.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:e.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:e.maxComputeWorkgroupSizeZ,maxComputeWorkgroupsPerDimension:e.maxComputeWorkgroupsPerDimension};for(let o of Hg){let a=t[o];a!==void 0&&(r[o]=Math.min(r[o],a))}return r},Dv=(e,t)=>{let n=Hg.filter(r=>t[r]<e[r]).map(r=>`${r}: granted ${t[r]} < required ${e[r]}`);if(n.length>0)throw new od(`requiredLimits are not satisfied: ${n.join(", ")}`)},kC=[],Fv=(e,t)=>{if(t!==!0)return!1;if(!e.has(Fi))throw new _t(`gpuTiming: true was specified, but the adapter lacks '${Fi}' (available: ${[...e].sort().join(", ")||"none"}). To continue without timing, omit gpuTiming (= do not request it) or set it to false`);return!0},Wv=(e,t)=>{if(t!==void 0&&typeof t!="boolean"&&t!=="available")throw new _t("shaderF16 must be a boolean or 'available'");if(t==="available")return e.has(An);if(t!==!0)return!1;if(!e.has(An))throw new _t(`shaderF16: true was specified, but the adapter lacks '${An}' (available: ${[...e].sort().join(", ")||"none"}). The f16 compute variants ('f16' of attentionCompute / linearCompute) cannot be used in this environment \u2014 omit shaderF16 to run on the default f32 path`);return!0},$C=`// karume shader-f16 canary (compare a known answer \u2014 a listed feature is no evidence that it "works")
enable f16;
@group(0) @binding(0) var<storage, read_write> out: array<f32>;

var<workgroup> tile: array<f16, 4>;

@compute @workgroup_size(4)
fn main(@builtin(local_invocation_id) lid: vec3<u32>) {
  // Pass run-time values (derived from lid) through the f16 shared tile \u2014 a path constant folding
  // cannot remove
  tile[lid.x] = f16(1.0 + f32(lid.x) * 0.00048828125);
  workgroupBarrier();
  if (lid.x == 0u) {
    // \u2460 round trip through the shared f16 tile + RTNE (1.0 + 1.0 + 1.0009765625 + 1.001953125)
    var acc = 0.0;
    for (var i = 0u; i < 4u; i = i + 1u) {
      acc = acc + f32(tile[i]);
    }
    out[0] = acc;
    // \u2461 f16 semantics in a constant expression (1 + 2^-11 is a binary16 tie \u2192 the even side, 1.0)
    out[1] = f32(f16(1.0 + 0.00048828125));
  }
}
`,Vg=[4.0029296875,1],Ps=(e,t,n,r="shader-f16")=>Promise.race([t,e.lost.then(o=>{throw new ur(`${r} canary: device was lost during ${n} (rebuild required)${Di(o)}`)})]),Uv=async e=>{let t=await jv(e);if(t!==void 0)throw new _t(`${t} Omit shaderF16 and run on the default f32 path`)},jv=async e=>{let t=Vg.length*4,n=e.createBuffer({size:t,usage:j.STORAGE|j.COPY_SRC}),r=e.createBuffer({size:t,usage:j.COPY_DST|j.MAP_READ});try{let o=await Ps(e,Br(e,"shader-f16 canary",()=>e.createComputePipeline({layout:"auto",compute:{module:e.createShaderModule({code:$C}),entryPoint:"main"}})),"pipeline creation"),a=e.createBindGroup({layout:o.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:n}}]}),s=e.createCommandEncoder(),i=s.beginComputePass();i.setPipeline(o),i.setBindGroup(0,a),i.dispatchWorkgroups(1),i.end(),s.copyBufferToBuffer(n,0,r,0,t),e.queue.submit([s.finish()]),await Ps(e,r.mapAsync(ut.READ),"readback");let d=[...new Float32Array(r.getMappedRange().slice(0))];return r.unmap(),Vg.every((l,u)=>d[u]===l)?void 0:`'${An}' is listed, but an actual run of the f16 kernel does not match the known answer (expected [${Vg.join(", ")}] / observed [${d.join(", ")}]). The f16 implementation of this environment cannot be trusted (all zeros is the same silent failure as denoland/deno#23125; a mismatch in the first element alone means the rounding through the shared f16 tile did not happen).`}finally{r.destroy(),n.destroy()}},vC="shader-f16-canary-failed",SC=e=>`@karume/runtime: this adapter lists '${An}', but the shader-f16 canary failed
  (${e}),
  so acquireGpu({ shaderF16: "available" }) acquired the device without it.
f16 compute (linearCompute / attentionCompute "f16") runs as "f32" on this device, with the numbers of the f32 path.
Pass shaderF16: true to make this an error instead.`,xC=async e=>{try{return await jv(e)}catch(t){if(t instanceof lr||t instanceof Or)return t.message;throw t}},_C=Object.freeze({vendor:"",architecture:"",device:"",description:"",subgroupMinSize:0,subgroupMaxSize:0,isFallbackAdapter:!1}),Qg=e=>e.info??_C,AC=e=>{let n=e.wgslLanguageFeatures;return new Set(n??[])},bu=32,RC=e=>{let t=e?.subgroupMinSize??0,n=e?.subgroupMaxSize??0;if(!(t<=0||n<=0))return t<=bu&&bu<=n?void 0:[t,n]},zv=(e,t,n,r)=>{if(n!==void 0&&typeof n!="boolean"&&n!=="available")throw new _t("subgroups must be a boolean or 'available'");let o=RC(r);if(n==="available")return e.has("subgroups")&&e.has("subgroup-size-control")&&t.has("subgroup_id")&&o===void 0?["subgroups","subgroup-size-control"]:[];if(n!==!0)return[];for(let a of["subgroups","subgroup-size-control"])if(!e.has(a))throw new _t(`subgroups: true was specified, but the adapter lacks '${a}'`);if(!t.has("subgroup_id"))throw new _t("subgroups: true requires the WGSL language feature 'subgroup_id'");if(o!==void 0)throw new _t(`subgroups: true was specified, but the adapter reports subgroup sizes [${o[0]}, ${o[1]}], which exclude ${bu}: the subgroup forms of the GEMV and of the RMS reduction need ${bu} lanes. Omit subgroups to run the portable forms (subgroups: "available" acquires without the features on such a device)`);return["subgroups","subgroup-size-control"]},Xg=async e=>{let t=`enable subgroups, subgroup_size_control;
@group(0) @binding(0) var<storage, read_write> out: array<f32>;
var<workgroup> partial: array<f32, 8>;
@compute @workgroup_size(256) @subgroup_size(32)
fn main(@builtin(local_invocation_index) lid: u32,
  @builtin(subgroup_invocation_id) sub: u32, @builtin(subgroup_id) sg: u32,
  @builtin(num_subgroups) count: u32, @builtin(subgroup_size) size: u32) {
  let value = subgroupAdd(f32(lid + 1u));
  if (subgroupElect()) { partial[sg] = value; }
  workgroupBarrier();
  var across = 0.0;
  if (sub < count) { across = partial[sub]; }
  let sum = subgroupAdd(across);
  out[lid] = select(-1.0, sum, size == 32u && count == 8u);
}`,n=e.createBuffer({size:1024,usage:j.STORAGE|j.COPY_SRC}),r=e.createBuffer({size:1024,usage:j.COPY_DST|j.MAP_READ});try{await Ps(e,Br(e,"subgroups canary",()=>{let a=e.createComputePipeline({layout:"auto",compute:{module:e.createShaderModule({code:t}),entryPoint:"main"}}),s=e.createBindGroup({layout:a.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:n}}]}),i=e.createCommandEncoder(),d=i.beginComputePass();d.setPipeline(a),d.setBindGroup(0,s),d.dispatchWorkgroups(1),d.end(),i.copyBufferToBuffer(n,0,r,0,1024),e.queue.submit([i.finish()])}),"execution","subgroups"),await Ps(e,r.mapAsync(ut.READ),"readback","subgroups");let o=new Float32Array(r.getMappedRange().slice(0));if(r.unmap(),o.length!==256||o.some(a=>a!==32896))throw new _t("subgroups canary: the 32-lane reduction does not match the known answer")}finally{r.destroy(),n.destroy()}},PC="subgroups-canary-failed",EC=e=>`@karume/runtime: this device advertises 32-lane subgroups, but the subgroups canary failed
  (${e.message}),
  so acquireGpu({ subgroups: "available" }) acquired the device without the subgroup features.
Kernels whose subgroup form is optional take their portable form (the same numbers, more slowly).
Pass subgroups: true to make this an error instead.`,OC=async e=>{try{await Xg(e);return}catch(t){if(t instanceof lr)return{notice:void 0};if(t instanceof _t||t instanceof Or)return{notice:EC(t)};throw t}},qv=async e=>{let t=`enable subgroups, subgroup_size_control;
@group(0) @binding(0) var<storage, read_write> out: array<f32>;
@compute @workgroup_size(256) @subgroup_size(32)
fn main(@builtin(local_invocation_index) lid: u32,
  @builtin(subgroup_invocation_id) sub: u32, @builtin(subgroup_id) sg: u32) {
  out[lid] = select(0.0, 1.0, sub == lid % 32u && sg == lid / 32u);
}`,n=e.createBuffer({size:1024,usage:j.STORAGE|j.COPY_SRC}),r=e.createBuffer({size:1024,usage:j.COPY_DST|j.MAP_READ});try{await Ps(e,Br(e,"subgroup lane-mapping probe",()=>{let a=e.createComputePipeline({layout:"auto",compute:{module:e.createShaderModule({code:t}),entryPoint:"main"}}),s=e.createBindGroup({layout:a.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:n}}]}),i=e.createCommandEncoder(),d=i.beginComputePass();d.setPipeline(a),d.setBindGroup(0,s),d.dispatchWorkgroups(1),d.end(),i.copyBufferToBuffer(n,0,r,0,1024),e.queue.submit([i.finish()])}),"execution","subgroups"),await Ps(e,r.mapAsync(ut.READ),"readback","subgroups");let o=new Float32Array(r.getMappedRange().slice(0));return r.unmap(),o.length===256&&o.every(a=>a===1)}finally{n.destroy(),r.destroy()}},Kv=Symbol("karume.limitCaps"),Zg=async(e,t)=>{let n=t??navigator.gpu;if(n===void 0)throw new Rs("navigator.gpu does not exist (an environment without WebGPU; on Node, pass an implementation in AcquireGpuOptions.gpu)");let r=await n.requestAdapter(e);if(r===null)throw new Rs("Cannot obtain a GPUAdapter (no supported GPU / driver)");return{gpu:n,adapter:r}},BC=(e,t,n,r,o,a)=>{let s=Yg(e.limits,r[Kv]);if(o!==void 0)try{Iv(o,s)}catch(l){throw Qv(typeof r.geometryProfile=="function"?Yv:Hv,l)}let i=Fv(e.features,r.gpuTiming),d=Wv(e.features,a.shaderF16),c=zv(e.features,n,a.subgroups,t);return{limits:s,shaderF16:d,subgroupFeatures:c,requiredFeatures:[...kC,...i?[Fi]:[],...d?[An]:[],...c]}},CC=async(e,t,n)=>{let r=await e.requestDevice({requiredFeatures:[...t.requiredFeatures],requiredLimits:t.limits});try{if(Dv(t.limits,r.limits),t.shaderF16&&n==="available"){let o=await xC(r);if(o!==void 0)return r.destroy(),{shaderF16Miss:o}}else t.shaderF16&&await Uv(r)}catch(o){throw r.destroy(),o}return{device:r}},wu=async(e={})=>{let t=e.geometryProfile,n=t===void 0||typeof t=="function"?void 0:Xv(t,Hv),{gpu:r,adapter:o}=await Zg(e.adapter,e.gpu),a=Qg(o),s=typeof t=="function"?GC(t(a)):n,i=AC(r);return Vv(r,o,a,e,i,s,{shaderF16:e.shaderF16,subgroups:e.subgroups},[])},Vv=async(e,t,n,r,o,a,s,i)=>{let d=BC(t,n,o,r,a,s),c=await CC(t,d,s.shaderF16);if(c.shaderF16Miss!==void 0)return Lv(e,r,o,a,{...s,shaderF16:!1},[...i,{key:vC,message:SC(c.shaderF16Miss)}]);let l=c.device,u=!1,p;try{d.subgroupFeatures.length>0&&(s.subgroups==="available"?p=await OC(l):await Xg(l),u=p===void 0&&await qv(l))}catch(f){throw l.destroy(),f}if(p===void 0){let f=new Li(l,n,d.limits,o,r.onDeviceLost,a,u);for(let m of i)f[B].warnOnce(m.key,m.message);return f}return l.destroy(),Lv(e,r,o,a,{...s,subgroups:!1},p.notice===void 0?i:[...i,{key:PC,message:p.notice}])},Lv=async(e,t,n,r,o,a)=>{let{adapter:s}=await Zg(t.adapter,e);return Vv(e,s,Qg(s),t,n,r,o,a)},Hv="geometryProfile",Yv="geometryProfile (callback return value)",Qv=(e,t)=>t instanceof $?new _t(`${e}: ${t.message}`):t,Xv=(e,t)=>{try{Kg(e)}catch(n){throw Qv(t,n)}return structuredClone(e)},TC=e=>typeof e=="object"&&e!==null&&"then"in e&&typeof e.then=="function",IC=()=>{},NC=e=>{try{Reflect.apply(Promise.prototype.then,e,[void 0,IC])}catch(t){if(!(t instanceof TypeError))throw t}},GC=e=>{if(TC(e))throw NC(e),new _t("geometryProfile: the callback returned a Promise (it must be a synchronous function \u2014 load the saved table before acquireGpu, and let the callback only pick a table from the loaded values)");return e===void 0?void 0:Xv(e,Yv)},ku=async(e={})=>{let{adapter:t}=await Zg(e.adapter,e.gpu);return Yg(t.limits)};var Wr=class extends Error{name="SubmitPolicyError"},Jv=Object.freeze({timeBudgetMs:100,initialChunkSize:16,minChunkSize:1,maxChunkSize:1024}),Jg=e=>({timeBudgetMs:e.timeBudgetMs,initialChunkSize:e.initialChunkSize,minChunkSize:e.minChunkSize,maxChunkSize:e.maxChunkSize}),MC=.5,LC=64,DC=2,FC=e=>{for(let t of["initialChunkSize","minChunkSize","maxChunkSize"]){let n=e[t];if(!Number.isInteger(n)||n<1)throw new Wr(`SubmitPolicy.${t} must be an integer >= 1: ${n}`)}if(e.minChunkSize>e.maxChunkSize)throw new Wr(`SubmitPolicy.minChunkSize (${e.minChunkSize}) exceeds maxChunkSize (${e.maxChunkSize})`);if(e.initialChunkSize<e.minChunkSize||e.initialChunkSize>e.maxChunkSize)throw new Wr(`SubmitPolicy.initialChunkSize (${e.initialChunkSize}) is outside [${e.minChunkSize}, ${e.maxChunkSize}]`);if(!(e.timeBudgetMs>0)||!Number.isFinite(e.timeBudgetMs))throw new Wr(`SubmitPolicy.timeBudgetMs must be a positive finite number: ${e.timeBudgetMs}`)},WC=32,UC=8,Es=2048,Zv=e=>{e.readBuffer.destroy(),e.resolveBuffer.destroy(),e.querySet.destroy()},$u=class{#e;#t;#n;#r;#a=[];#s=0;#i=0;#o=0;#d=[];#c=0;#l=0;#p;#g=0;#u=0;#f=0;#h=[];#m;#y=0;#b;#w;#A;#x=[];#O=new Map;#B=0;#k;constructor(t,n=Jv,r=()=>performance.now()){let o=Jg(n);if(FC(o),this.#e=t,this.#t=t.device,this.#n=o,this.#r=r,this.#A=t.gpuTimingEnabled,this.#A&&o.maxChunkSize*2>Es)throw new Wr(`On a device with GPU timing enabled, SubmitPolicy.maxChunkSize (${o.maxChunkSize}) exceeds the querySet capacity (${o.maxChunkSize*2} queries > ${Es}). Set maxChunkSize to ${Es/2} or less, or set gpuTiming: false to turn timing off`)}dispatch(t,n,r,o){let a=r[0]*r[1]*r[2];this.#T(this.#s+a)&&this.#v(),this.#a.push({kind:"dispatch",pipeline:t,bindGroup:n,workgroups:r,work:a,key:o}),this.#s+=a,this.#o+=1,this.#a.length>=this.#R()&&this.#v()}copyBuffer(t,n,r,o,a){this.#a.push({kind:"copy",source:t,sourceOffset:n,destination:r,destinationOffset:o,size:a}),this.#a.length>=this.#R()&&this.#v()}submitPending(){this.#v()}backpressure(){for(this.#u-this.#f>=LC&&this.#G();this.#h[0]?.settled===!0;)this.#h.shift();let t=this.#h[0];if(!(t===void 0||this.#h.length<=DC))return this.#v(),this.#e[B].raceDeviceLost(t.work,"in-flight submit bound wait")}closeMeasurementWindowAfterFence(){this.#L()}discardMeasurementWindow(){this.#p=void 0,this.#g=0,this.#u=0,this.#f=0}discard(){this.#l+=this.#a.filter(t=>t.kind==="dispatch").length,this.#a.length=0,this.#s=0;for(let t of this.#x)Zv(t);this.#x.length=0}async flush(){this.#v(),await this.#e[B].raceDeviceLost(this.#t.queue.onSubmittedWorkDone(),"flush"),this.#L(),await this.#I()}async releaseDestroyed(){this.#t.queue.submit([]),await this.#e[B].raceDeviceLost(this.#t.queue.onSubmittedWorkDone(),"the release of destroyed buffers")}get timing(){if(!this.#A)return;let t=[...this.#O].map(([n,r])=>({key:n,...r})).sort((n,r)=>r.ns-n.ns||(n.key<r.key?-1:n.key>r.key?1:0));return{entries:t,totalNs:t.reduce((n,r)=>n+r.ns,0),dispatchCount:t.reduce((n,r)=>n+r.dispatchCount,0),clampedNegativeSamples:this.#B}}resetTiming(){this.#O.clear(),this.#B=0}get submitCount(){return this.#i}get stats(){return{submitCount:this.#i,dispatchCount:this.#o,measuredMs:[...this.#d],measuredCount:this.#c,discardedDispatches:this.#l,currentChunkSize:this.#R(),msPerWorkgroup:this.#w,chunkBudget:{budgetMs:this.#S(),maxEstimatedMs:this.#m,overBudgetChunks:this.#y,maxWindowMeanMs:this.#b,...this.#k===void 0?{}:{submitGpuTime:{submits:this.#k.submits,maxNs:this.#k.maxNs,unbackedSubmits:this.#k.unbackedSubmits,...this.#k.maxUnbackedNs===void 0?{}:{maxUnbackedNs:this.#k.maxUnbackedNs},maxDispatchNs:this.#k.maxDispatchNs,...this.#k.maxDispatchKey===void 0?{}:{maxDispatchKey:this.#k.maxDispatchKey}}}}}}#S(){return this.#n.timeBudgetMs*MC}#R(){return this.#w===void 0?this.#n.initialChunkSize:this.#n.maxChunkSize}#T(t){let n=this.#w;return n===void 0||this.#a.length<this.#n.minChunkSize?!1:t*n>this.#S()}#v(){let t=this.#a;if(t.length===0)return;this.#a=[];let n=this.#s;this.#s=0;let r=this.#t.createCommandEncoder();this.#A&&!this.#e[B].timingSuspended()?this.#P(r,t,this.#w!==void 0):this.#_(r,t);let o=this.#r();this.#t.queue.submit([r.finish()]),this.#i+=1,this.#p??=o,this.#g+=n,this.#u+=1,this.#$(n)}#G(){this.#f=this.#u;let t={work:this.#t.queue.onSubmittedWorkDone(),settled:!1},n=()=>{t.settled=!0};t.work.then(n,n),this.#h.push(t)}#$(t){let n=this.#w;if(n===void 0)return;let r=t*n;(this.#m===void 0||r>this.#m)&&(this.#m=r),r>this.#S()&&(this.#y+=1)}#_(t,n){let r;for(let o of n){if(o.kind==="copy"){r?.end(),r=void 0,t.copyBufferToBuffer(o.source,o.sourceOffset,o.destination,o.destinationOffset,o.size);continue}r??=t.beginComputePass(),r.setPipeline(o.pipeline),r.setBindGroup(0,o.bindGroup),r.dispatchWorkgroups(...o.workgroups)}r?.end()}#P(t,n,r){let o=n.filter(f=>f.kind==="dispatch");if(o.length===0){this.#_(t,n);return}let a=o.length*2;if(a>Es)throw new Wr(`GPU timing querySet capacity exceeded (${o.length} dispatches = ${a} queries > ${Es}). Set SubmitPolicy.maxChunkSize to ${Es/2} or less, or set gpuTiming: false to turn timing off`);let s=a*UC,i=[],d;try{let f=this.#t.createQuerySet({type:"timestamp",count:a});i.push(f);let m=this.#t.createBuffer({size:s,usage:j.QUERY_RESOLVE|j.COPY_SRC});i.push(m);let g=this.#t.createBuffer({size:s,usage:j.COPY_DST|j.MAP_READ});d={querySet:f,resolveBuffer:m,readBuffer:g,entries:o.map(y=>({key:y.key,work:y.work})),backed:r}}catch(f){for(let m of i)m.destroy();throw f}this.#x.push(d);let{querySet:c,resolveBuffer:l,readBuffer:u}=d,p=0;for(let f of n){if(f.kind==="copy"){t.copyBufferToBuffer(f.source,f.sourceOffset,f.destination,f.destinationOffset,f.size);continue}let m=t.beginComputePass({timestampWrites:{querySet:c,beginningOfPassWriteIndex:p*2,endOfPassWriteIndex:p*2+1}});m.setPipeline(f.pipeline),m.setBindGroup(0,f.bindGroup),m.dispatchWorkgroups(...f.workgroups),m.end(),p+=1}t.resolveQuerySet(c,0,a,l,0),t.copyBufferToBuffer(l,0,u,0,s)}async#I(){if(this.#x.length===0)return;let t=this.#x;this.#x=[];try{await this.#e[B].raceDeviceLost(Promise.all(t.map(n=>n.readBuffer.mapAsync(ut.READ))),"timestamp collection");for(let n of t){let r=new BigUint64Array(n.readBuffer.getMappedRange());this.#C(n.entries,r),this.#E(n,r),n.readBuffer.unmap()}}finally{for(let n of t)Zv(n)}}#C(t,n){for(let[r,o]of t.entries()){let a=n[r*2+1]-n[r*2];a<0n&&(this.#B+=1);let s=this.#O.get(o.key)??{ns:0,dispatchCount:0,workgroupCount:0};s.ns+=a<0n?0:Number(a),s.dispatchCount+=1,s.workgroupCount+=o.work,this.#O.set(o.key,s)}}#E(t,n){let r=n[0],o=n[0];for(let i of n)i<r&&(r=i),i>o&&(o=i);let a=Number(o-r),s=this.#k??={submits:0,maxNs:0,unbackedSubmits:0,maxUnbackedNs:void 0,maxDispatchNs:0,maxDispatchKey:void 0};s.submits+=1,s.maxNs=Math.max(s.maxNs,a),t.backed||(s.unbackedSubmits+=1,s.maxUnbackedNs=Math.max(s.maxUnbackedNs??0,a));for(let[i,d]of t.entries.entries()){let c=n[i*2+1]-n[i*2],l=c<0n?0:Number(c);l>s.maxDispatchNs&&(s.maxDispatchNs=l,s.maxDispatchKey=d.key)}}#L(){let t=this.#p;if(t===void 0)return;let n=this.#r()-t,r=this.#g,o=n/this.#u;(this.#b===void 0||o>this.#b)&&(this.#b=o),this.#p=void 0,this.#g=0,this.#u=0,this.#f=0,this.#d.push(n),this.#d.length>WC&&this.#d.shift(),this.#c+=1,n>0&&r>0&&(this.#w=n/r)}};var R=class extends Error{name="OpContractError"},ad=["neg","abs","exp","log","log1p","sqrt","sin","tanh","sigmoid","relu","gelu","gelu_tanh","bitwise_not","clamp","clamp_min","leaky_relu","ge_scalar","le_scalar","gt_scalar"],sd=["add","sub","mul","div","ge","bitwise_and"],id=["sum","amax","amin"],Os="argmax",Io="topk",mt="where",dd="cumsum",vu="matmul",cd="bmm",ld="gather",In="cast",wr="reshape",ud="permute",Bs="expand",pd="slice",fd="cat",md="pad",gd="flip",No="sym_prefix_slice",At="linear",Ur="layer_norm",Aa="attention",Xt="state_append",jr="rms_norm",Nn="static_quantize",hd="softmax",Ra="safe_softmax",kr="embedding",yd="masked_fill",$r="conv1d",Pa="conv2d",zr="conv3d",Ea="conv_transpose1d",bd="deform_conv2d",wd="upsample_bilinear2d",kd="group_norm",eh=["gru_scan","gru_scan_reverse"],$d="gated_delta_scan",Le="expert_linear",it=new Map([[At,1],[$r,1],[Pa,1],[zr,1],[Ea,1],[kr,0],[Le,2]]),th=new Map([[At,0],[$r,0],[Pa,0],[zr,0],[Ea,1],[kr,0],[Le,0]]);var jC=11754943508222875e-54,Go=e=>{if(!Number.isFinite(e)||e<=0)return"not-positive";let t=Math.fround(e);if(t<jC)return"subnormal";if(!Number.isFinite(t))return"overflow"};var tS=(e,t)=>{if(!Zm(e))throw new R(`${t}: cast target is not a semantic dtype (${Un.join(" / ")}): ${JSON.stringify(e)}`);return e},nh=(e,t)=>tS(Object.hasOwn(e,"to")?e.to:void 0,`${t} attrs.to`),nS={to:(e,t)=>{tS(e,t)}},rS=(e,t)=>{if(!Array.isArray(e)||e.length===0)throw new R(`${t}: permute dims is not a non-empty array: ${JSON.stringify(e)}`);let n=e.map(r=>{if(typeof r!="number"||!Number.isSafeInteger(r)||r<0)throw new R(`${t}: permute dims has an element that is not a non-negative integer: ${JSON.stringify(e)}`);return r});if(new Set(n).size!==n.length)throw new R(`${t}: permute dims [${n.join(",")}] has duplicates`);return n},Mo=(e,t)=>rS(Object.hasOwn(e,"dims")?e.dims:void 0,`${t} attrs.dims`),oS={dims:(e,t)=>{rS(e,t)}},oe=(e,t)=>Object.hasOwn(e,t)?e[t]:void 0,H=(e,t,n)=>{if(typeof e!="number"||!Number.isSafeInteger(e)||e<n)throw new R(`${t}: not an integer >= ${n}: ${JSON.stringify(e)}`);return e},aS={dim:(e,t)=>{H(e,t,0)},start:(e,t)=>{H(e,t,0)},end:(e,t)=>{H(e,t,0)}},Gn=(e,t)=>({dim:H(oe(e,"dim"),`${t} attrs.dim`,0),start:H(oe(e,"start"),`${t} attrs.start`,0),end:H(oe(e,"end"),`${t} attrs.end`,0)}),rh={dim:(e,t)=>{H(e,t,0)}},Sr=(e,t)=>H(oe(e,"dim"),`${t} attrs.dim`,0),Oa=(e,t)=>H(oe(e,"dim"),`${t} attrs.dim`,0),sS={left:(e,t)=>{H(e,t,0)},right:(e,t)=>{H(e,t,0)}},vd=(e,t)=>({left:H(oe(e,"left"),`${t} attrs.left`,0),right:H(oe(e,"right"),`${t} attrs.right`,0)}),eS=["dim","coeff","offset"],iS=(e,t)=>{if(!Array.isArray(e)||e.length===0)throw new R(`${t}: sym_prefix_slice slices is not a non-empty array: ${JSON.stringify(e)}`);let n=e.map((o,a)=>{let s=`${t}[${a}]`;if(typeof o!="object"||o===null||Array.isArray(o))throw new R(`${s}: not an object: ${JSON.stringify(o)}`);let i=o,d=Object.keys(i).filter(c=>!eS.some(l=>l===c));if(d.length>0)throw new R(`${s}: unknown keys [${d.sort().join(", ")}]`);for(let c of eS)if(!Object.hasOwn(i,c))throw new R(`${s}: key '${c}' is missing`);return{dim:H(i.dim,`${s}.dim`,0),coeff:H(i.coeff,`${s}.coeff`,1),offset:H(i.offset,`${s}.offset`,0)}}),r=n.map(o=>o.dim);if(new Set(r).size!==r.length)throw new R(`${t}: sym_prefix_slice slices has the same dim twice`);return n},dS=(e,t)=>{if(typeof e!="string"||!Gi(e))throw new R(`${t}: sym_prefix_slice sym is not a symbol name: ${JSON.stringify(e)}`);return e},cS={sym:(e,t)=>{dS(e,t)},slices:(e,t)=>{iS(e,t)}},Sd=(e,t)=>({sym:dS(oe(e,"sym"),`${t} attrs.sym`),slices:iS(oe(e,"slices"),`${t} attrs.slices`)}),lS=(e,t)=>{if(!Array.isArray(e)||e.length!==1)throw new R(`${t}: layer_norm normalized_shape must be an array of length 1 (only last-dimension normalisation can run): ${JSON.stringify(e)}`);return[H(e[0],`${t}[0]`,1)]},Ts=(e,t,n)=>{let r=typeof e=="number"?Go(e):"not-positive";if(typeof e!="number"||r==="not-positive")throw new R(`${t}: ${n} eps is not a finite positive number: ${JSON.stringify(e)}`);if(r==="subnormal")throw new R(`${t}: ${n} eps does not round to a normal f32 number (an FTZ implementation would run with eps=0 on the GPU side only): ${JSON.stringify(e)}`);if(r==="overflow")throw new R(`${t}: ${n} eps becomes infinite when rounded to f32 (the GPU side alone would run with eps=Inf): ${JSON.stringify(e)}`);return e},Vn=(e,t,n)=>{if(typeof e!="number"||!Number.isFinite(e))throw new R(`${t}: ${n} is not a finite number: ${JSON.stringify(e)}`);if(!Number.isFinite(Math.fround(e)))throw new R(`${t}: ${n} becomes infinite when rounded to f32: ${JSON.stringify(e)}`);return e},uS=(e,t)=>Vn(e,t,"masked_fill value"),pS={eps:(e,t)=>{Ts(e,t,"layer_norm")},normalized_shape:(e,t)=>{lS(e,t)}},fS={eps:(e,t)=>{Ts(e,t,"rms_norm")}},qr=(e,t)=>Ts(oe(e,"eps"),`${t} attrs.eps`,"rms_norm"),oh={dim:(e,t)=>{H(e,t,0)}},mS={scale:(e,t)=>{Vn(e,t,"attention scale")}},Ba=(e,t)=>Vn(oe(e,"scale"),`${t} attrs.scale`,"attention scale"),ah={window:(e,t)=>{H(e,t,1)}},sh={readonly:(e,t)=>{if(e!==!0)throw new R(`${t}: ${JSON.stringify(e)} is not allowed (readonly accepts only true \u2014 omitting the field means the states form that also reads this step's k/v)`)}},fn=(e,t)=>Object.hasOwn(e,"readonly")?(sh.readonly(e.readonly,`${t} attrs.readonly`),!0):!1,gS={band:(e,t)=>{H(e,t,0)}},Hn=(e,t)=>Object.hasOwn(e,"band")?H(e.band,`${t} attrs.band`,0):void 0,Wt=(e,t)=>Object.hasOwn(e,"window")?H(e.window,`${t} attrs.window`,1):void 0,hS={padding_idx:(e,t)=>{H(e,t,-1)}},yS={value:(e,t)=>{uS(e,t)}},bS={min:(e,t)=>{Vn(e,t,"clamp min")},max:(e,t)=>{Vn(e,t,"clamp max")}},wS={min:(e,t)=>{Vn(e,t,"clamp_min min")}},kS={negative_slope:(e,t)=>{Vn(e,t,"leaky_relu negative_slope")}},Su={value:(e,t)=>{Vn(e,t,"comparison op value")}},$S={dim:(e,t)=>{H(e,t,0)}},vS={dim:(e,t)=>{H(e,t,0)}},SS={k:(e,t)=>{H(e,t,1)}},xS={dilation:(e,t)=>{H(e,t,1)},groups:(e,t)=>{H(e,t,1)},padding:(e,t)=>{H(e,t,0)},stride:(e,t)=>{H(e,t,1)}},_S={padding:(e,t)=>{H(e,t,0)},stride:(e,t)=>{H(e,t,1)}},Lo=(e,t)=>({normalizedShape:lS(oe(e,"normalized_shape"),`${t} attrs.normalized_shape`),eps:Ts(oe(e,"eps"),`${t} attrs.eps`,"layer_norm")}),xd=(e,t)=>H(oe(e,"dim"),`${t} attrs.dim`,0),ih=(e,t)=>uS(oe(e,"value"),`${t} attrs.value`),dh=(e,t)=>H(oe(e,"dim"),`${t} attrs.dim`,0),_d=(e,t)=>H(oe(e,"dim"),`${t} attrs.dim`,0),Kr=(e,t)=>H(oe(e,"k"),`${t} attrs.k`,1),xu=new Map([["clamp",["min","max"]],["clamp_min",["min"]],["leaky_relu",["negative_slope"]],["ge_scalar",["value"]],["le_scalar",["value"]],["gt_scalar",["value"]]]),_u=e=>xu.get(e)?.length??0,vr=(e,t,n,r)=>{if(!Array.isArray(e)||e.length!==2)throw new R(`${t}: ${r} is not an array [H, W] of length 2: ${JSON.stringify(e)}`);return[H(e[0],`${t}[0]`,n),H(e[1],`${t}[1]`,n)]},AS={dilation:(e,t)=>{vr(e,t,1,"conv2d dilation")},groups:(e,t)=>{H(e,t,1)},padding:(e,t)=>{vr(e,t,0,"conv2d padding")},stride:(e,t)=>{vr(e,t,1,"conv2d stride")}},Ad=(e,t)=>({stride:vr(oe(e,"stride"),`${t} attrs.stride`,1,"conv2d stride"),padding:vr(oe(e,"padding"),`${t} attrs.padding`,0,"conv2d padding"),dilation:vr(oe(e,"dilation"),`${t} attrs.dilation`,1,"conv2d dilation"),groups:H(oe(e,"groups"),`${t} attrs.groups`,1)}),Cs=(e,t,n,r)=>{if(!Array.isArray(e)||e.length!==3)throw new R(`${t}: ${r} is not an array [T, H, W] of length 3: ${JSON.stringify(e)}`);return[H(e[0],`${t}[0]`,n),H(e[1],`${t}[1]`,n),H(e[2],`${t}[2]`,n)]},RS={dilation:(e,t)=>{Cs(e,t,1,"conv3d dilation")},groups:(e,t)=>{H(e,t,1)},padding:(e,t)=>{Cs(e,t,0,"conv3d padding")},stride:(e,t)=>{Cs(e,t,1,"conv3d stride")}},Do=(e,t)=>({stride:Cs(oe(e,"stride"),`${t} attrs.stride`,1,"conv3d stride"),padding:Cs(oe(e,"padding"),`${t} attrs.padding`,0,"conv3d padding"),dilation:Cs(oe(e,"dilation"),`${t} attrs.dilation`,1,"conv3d dilation"),groups:H(oe(e,"groups"),`${t} attrs.groups`,1)}),PS={padding:(e,t)=>{vr(e,t,0,"deform_conv2d padding")}},Rd=(e,t)=>({padding:vr(oe(e,"padding"),`${t} attrs.padding`,0,"deform_conv2d padding")}),ES={output_size:(e,t)=>{vr(e,t,1,"upsample_bilinear2d output_size")}},OS={eps:(e,t)=>{Ts(e,t,"group_norm")},num_groups:(e,t)=>{H(e,t,1)}},Ca=(e,t)=>({groups:H(oe(e,"num_groups"),`${t} attrs.num_groups`,1),eps:Ts(oe(e,"eps"),`${t} attrs.eps`,"group_norm")}),ch=(e,t)=>({outputSize:vr(oe(e,"output_size"),`${t} attrs.output_size`,1,"upsample_bilinear2d output_size")}),Ta=(e,t)=>({stride:H(oe(e,"stride"),`${t} attrs.stride`,1),padding:H(oe(e,"padding"),`${t} attrs.padding`,0),dilation:H(oe(e,"dilation"),`${t} attrs.dilation`,1),groups:H(oe(e,"groups"),`${t} attrs.groups`,1)}),Pd=(e,t)=>({stride:H(oe(e,"stride"),`${t} attrs.stride`,1),padding:H(oe(e,"padding"),`${t} attrs.padding`,0)}),BS=(e,t)=>{let n=Vn(e,t,"static_quantize scale");if(n<0||Math.fround(n)!==n)throw new R(`${t}: static_quantize scale must be non-negative and an exact f32 value`);return n},CS={scale:(e,t)=>{BS(e,t)}},Yn=(e,t)=>BS(oe(e,"scale"),`${t} attrs.scale`);var Ru=1,Fo=["f32"],lh=["f32","i32"],Au=["bool"],zC=["f32","bool"],uh=["i32"],ph=Un,fh={},qC=new Map([["mul",lh],["sub",lh],["bitwise_not",Au],["bitwise_and",Au],["sum",zC],[wr,ph],[Bs,ph],[No,lh]]),KC=e=>qC.get(e)??Fo,VC=new Map([["ge",[new Map([["f32","bool"]])]],["ge_scalar",[new Map([["f32","bool"]])]],["le_scalar",[new Map([["f32","bool"]])]],["gt_scalar",[new Map([["f32","bool"]])]],["sum",[new Map([["f32","f32"],["bool","i32"]])]],[mt,[new Map([["bool","f32"]])]],[Os,[new Map([["f32","i32"]])]],[Io,[new Map,new Map([["f32","i32"]])]],[Xt,[]]]),HC=[new Map],Od=(e,t,n)=>{let r=xu.get(e.name);if(r===void 0)return[];let o=r.map(a=>Vn(oe(t,a),`${n} attrs.${a}`,`op '${e.name}' ${a}`));if(e.name==="clamp"&&o[0]>o[1])throw new R(`${n}: clamp min ${o[0]} exceeds max ${o[1]}`);return o},YC=e=>e.kind==="uniform"?e.accept:Un.filter(t=>e.slots.some(n=>n.includes(t))),fe=(e,t=fh)=>Ia(e,{kind:"uniform",accept:KC(e)},t),QC=e=>e.kind==="uniform"?e.accept:e.slots[0],Ia=(e,t,n=fh)=>{let r=QC(t),o=(VC.get(e)??HC).map(a=>new Map(r.map(s=>[s,a.get(s)??s])));return{dtypes:YC(t),slotDtypes:t,outputDtypes:o,attrs:n}},XC=new Map([["clamp",bS],["clamp_min",wS],["leaky_relu",kS],["ge_scalar",Su],["le_scalar",Su],["gt_scalar",Su]]),Pu=new Map([...ad.map(e=>[e,{...fe(e,XC.get(e)??fh),kind:"unary",name:e,arity:1}]),...sd.map(e=>[e,{...fe(e),kind:"binary",name:e,arity:2}]),...id.map(e=>[e,{...fe(e,vS),kind:"rowReduce",name:e,arity:1}]),[mt,{...Ia(mt,{kind:"perSlot",slots:[Au,Fo,Fo]}),kind:"where",name:mt,arity:3}],[dd,{...fe(dd,$S),kind:"cumsum",name:dd,arity:1}],[vu,{...fe(vu),kind:"matmul",name:vu,arity:2}],[cd,{...fe(cd),kind:"bmm",name:cd,arity:2}],[ld,{...Ia(ld,{kind:"perSlot",slots:[Fo,uh]}),kind:"gather",name:ld,arity:2}],[Os,{...fe(Os),kind:"argmax",name:Os,arity:1}],[Io,{...fe(Io,SS),kind:"topk",name:Io,arity:1}],[In,{...Ia(In,{kind:"uniform",accept:ph},nS),kind:"cast",name:In,arity:1}],[wr,{...fe(wr),kind:"reshape",name:wr,arity:1}],[ud,{...fe(ud,oS),kind:"permute",name:ud,arity:1}],[Bs,{...fe(Bs),kind:"expand",name:Bs,arity:1}],[pd,{...fe(pd,aS),kind:"slice",name:pd,arity:1}],[fd,{...fe(fd,rh),kind:"cat",name:fd,arity:2,variadic:!0}],[md,{...fe(md,sS),kind:"pad",name:md,arity:1}],[gd,{...fe(gd,rh),kind:"flip",name:gd,arity:1}],[No,{...fe(No,cS),kind:"symPrefixSlice",name:No,arity:1}],[At,{...fe(At),kind:"linear",name:At,arity:3}],[Ur,{...fe(Ur,pS),kind:"layerNorm",name:Ur,arity:3}],[jr,{...fe(jr,fS),kind:"rmsNorm",name:jr,arity:2}],[Nn,{...fe(Nn,CS),kind:"staticQuantize",name:Nn,arity:1}],[hd,{...fe(hd,oh),kind:"softmax",name:hd,arity:1}],[Ra,{...fe(Ra,oh),kind:"safeSoftmax",name:Ra,arity:1}],[Aa,{...fe(Aa,mS),kind:"attention",name:Aa,arity:3,maxArity:4,optionalAttrs:{...ah,...sh},plainOptionalAttrs:gS,readonlyArity:Ru,states:{keys:["k","v"],required:!1}}],[Xt,{...fe(Xt),kind:"stateAppend",name:Xt,arity:1,optionalAttrs:ah,states:{keys:["slot"],required:!0}}],[kr,{...Ia(kr,{kind:"perSlot",slots:[Fo,uh]},hS),kind:"embedding",name:kr,arity:2}],[yd,{...Ia(yd,{kind:"perSlot",slots:[Fo,Au]},yS),kind:"maskedFill",name:yd,arity:2}],[$r,{...fe($r,xS),kind:"conv1d",name:$r,arity:3}],[Pa,{...fe(Pa,AS),kind:"conv2d",name:Pa,arity:3}],[zr,{...fe(zr,RS),kind:"conv3d",name:zr,arity:3}],[Ea,{...fe(Ea,_S),kind:"convTranspose1d",name:Ea,arity:3}],[bd,{...fe(bd,PS),kind:"deformConv2d",name:bd,arity:5}],[wd,{...fe(wd,ES),kind:"upsampleBilinear2d",name:wd,arity:1}],[kd,{...fe(kd,OS),kind:"groupNorm",name:kd,arity:3}],...eh.map(e=>[e,{...fe(e),kind:"gruScan",name:e,arity:4}]),[$d,{...fe($d),kind:"gatedDeltaScan",name:$d,arity:5}],[Le,{...Ia(Le,{kind:"perSlot",slots:[Fo,uh,Fo]}),kind:"expertLinear",name:Le,arity:3}]]),mh=e=>Object.keys(e.attrs),TS=e=>e.optionalAttrs===void 0?[]:Object.keys(e.optionalAttrs),IS=e=>e.plainOptionalAttrs===void 0?[]:Object.keys(e.plainOptionalAttrs),Ed=e=>e.outputDtypes.length,Eu=e=>{let t=e.slotDtypes;return t.kind==="uniform"?Array.from({length:e.maxArity??e.arity},()=>t.accept):t.slots},Bd=Un,ZC=()=>{let e=it.get(Le);if(e===void 0)throw new Error(`${Le} has no weight slot in WEIGHT_SLOTS`);return e},Cd={ops:new Map([...Pu].map(([e,t])=>[e,{dtypes:new Set(t.dtypes),slotDtypes:Eu(t).map(n=>new Set(n)),outDtypes:t.kind==="cast"?[new Set(Un)]:t.outputDtypes.map(n=>new Set(n.values())),attrKeys:new Set([...mh(t),...TS(t),...IS(t)])}])),storage:new Set(["f32","f16","bf16","i8","i4","i2","i32"]),opBoundStorage:new Map([["i4f16",new Map([[Le,ZC()]])]]),io:new Set(Bd)};var NS=(e,t)=>e.variadic===!0?t>=e.arity:t>=e.arity&&t<=(e.maxArity??e.arity),GS=e=>e.variadic===!0?`${e.arity} or more`:e.maxArity===void 0?`${e.arity}`:`${e.arity} or ${e.maxArity}`,Ou=(e,t,n,r)=>{if(!NS(e,t))throw new R(`${r}: op '${e.name}' ${n} is ${t} (contract: ${GS(e)})`)},Na=e=>{let t=Pu.get(e);if(t===void 0)throw new R(`op '${e}' is not in the contract table`);return t},Bu=(e,t)=>{let n=Na(e.op),r=Object.keys(e.states);if(tT(n,e,r,t),eT(n,e,r,t)){if(e.ins.length!==n.readonlyArity)throw new R(`${t}: op '${e.op}' readonly (past-only) form takes exactly ${n.readonlyArity} inputs (${e.ins.length} given \u2014 this step's k / v are not taken)`)}else{if(r.length>0&&n.maxArity!==void 0&&e.ins.length>n.arity)throw new R(`${t}: op '${e.op}' states form takes exactly ${n.arity} inputs (${e.ins.length} given \u2014 no optional trailing input)`);Ou(n,e.ins.length,"input count",t),JC(n,e.attrs,e.ins.length,t)}if(e.outs.length!==Ed(n))throw new R(`${t}: op '${e.op}' output count is ${e.outs.length} (contract: ${Ed(n)})`);return LS(n,e.attrs,r.length>0,t),MS(n,e.attrs,t),n},MS=(e,t,n)=>{for(let r of mh(e)){if(!Object.hasOwn(t,r))throw new R(`${n}: op '${e.name}' is missing required attr '${r}'`);e.attrs[r](t[r],`${n} attrs.${r}`)}for(let r of[e.optionalAttrs,e.plainOptionalAttrs])if(r!==void 0)for(let o of Object.keys(r))Object.hasOwn(t,o)&&r[o](t[o],`${n} attrs.${o}`)},JC=(e,t,n,r)=>{let o=e.plainOptionalAttrs;if(!(o===void 0||e.maxArity===void 0||n<=e.arity)){for(let a of Object.keys(o))if(Object.hasOwn(t,a))throw new R(`${r}: op '${e.name}' attrs.${a} cannot be declared together with the optional trailing input (${n} inputs given \u2014 one way to hide key columns per node)`)}},LS=(e,t,n,r)=>{let o=e.optionalAttrs,a=e.plainOptionalAttrs,s=Object.keys(t).filter(i=>!Object.hasOwn(e.attrs,i)&&(o===void 0||!Object.hasOwn(o,i))&&(a===void 0||!Object.hasOwn(a,i)));if(s.length>0)throw new R(`${r}: op '${e.name}' has attrs outside the contract [${s.sort().join(", ")}]`);if(a!==void 0&&n){for(let i of Object.keys(a))if(Object.hasOwn(t,i))throw new R(`${r}: op '${e.name}' attrs.${i} can be declared only on a node without a states field`)}if(!(o===void 0||n)){for(let i of Object.keys(o))if(Object.hasOwn(t,i))throw new R(`${r}: op '${e.name}' attrs.${i} can be declared only on a node with a states field`)}},eT=(e,t,n,r)=>{if(!Object.hasOwn(t.attrs,"readonly"))return!1;if(e.readonlyArity===void 0)throw new R(`${r}: op '${e.name}' has no attrs.readonly (only the states-form attention has a form that reads the past only)`);if(n.length===0)throw new R(`${r}: op '${e.name}' attrs.readonly can be declared only on a node with a states field`);return fn(t.attrs,r)},tT=(e,t,n,r)=>{let o=e.states;if(o===void 0){if(n.length>0)throw new R(`${r}: op '${e.name}' has no states field ([${[...n].sort().join(", ")}])`);return}if(n.length===0){if(o.required)throw new R(`${r}: op '${e.name}' states field is missing (contract: exactly [${o.keys.join(", ")}])`);return}let a=[...o.keys].sort(),s=[...n].sort();if(s.length!==a.length||s.some((c,l)=>c!==a[l]))throw new R(`${r}: op '${e.name}' states field keys are [${s.join(", ")}] (contract: exactly [${a.join(", ")}])`);let i=o.keys.map(c=>t.states[c]),d=i.findIndex((c,l)=>i.indexOf(c)!==l);if(d>=0)throw new R(`${r}: op '${e.name}' states field references the same slot '${i[d]}' from more than one field (mix-up detection)`)},Is=(e,t,n,r)=>{let o=e.outputDtypes[t];if(o===void 0)throw new R(`${r}: op '${e.name}' has no output slot ${t}`);let a=o.get(n);if(a===void 0)throw new R(`${r}: op '${e.name}' output dtype mapping has no input '${n}'`);return a},DS=(e,t,n)=>{if(!e.dtypes.includes(t))throw new R(`${n}: op '${e.name}' cannot run semantic dtype '${t}' (supported: ${e.dtypes.join(", ")})`)},FS=(e,t,n,r)=>{if(e.slotDtypes.kind==="uniform"){DS(e,n,r);return}let o=e.slotDtypes.slots[t];if(o===void 0)throw new R(`${r}: op '${e.name}' has no input slot ${t}`);if(!o.includes(n))throw new R(`${r}: op '${e.name}' input slot ${t} cannot run semantic dtype '${n}' (supported: ${o.join(", ")})`)},WS=(e,t,n,r)=>{if(t.forEach((o,a)=>{FS(e,a,o,n(a))}),e.slotDtypes.kind==="uniform"&&t.findIndex(a=>a!==t[0])>=0)throw new R(`${r}: op '${e.name}' input dtypes are mixed (${t.join(", ")})`)},gh=(e,t,n,r,o)=>{WS(e,n,s=>`${o} input '${t.ins[s]}'`,o);let a=e.kind==="cast"?[nh(t.attrs,o)]:e.outputDtypes.map((s,i)=>Is(e,i,n[0],o));if(r.length!==a.length)throw new R(`${o}: op '${e.name}' declares ${r.length} outputs (contract: ${a.length})`);return a.forEach((s,i)=>{if(r[i]!==s)throw new R(`${o}: output '${t.outs[i]}' declared dtype '${r[i]}' differs from the contract's '${s}'`)}),a};var ue=4,Wo=256,US={f32:"f32",i32:"i32",bool:"u32"},Cu=e=>{let t=Un.find(n=>n===e.dtype);if(t===void 0)throw new $(`strided codegen: element type '${e.dtype}' is not a semantic dtype`);return t},Id=e=>`strided:v1:${Cu(e)}:r${ue}:wg${Wo}`,Nd=e=>{let t=US[Cu(e)],n=i=>1+i,r=i=>1+ue+i,o=1+2*ue,a=["    var rem = i;"];for(let i=ue-1;i>=1;i-=1)a.push(`    let c${i} = rem % params[${n(i)}u]; rem = rem / params[${n(i)}u];`);a.push("    let c0 = rem;");let s=Array.from({length:ue},(i,d)=>`c${d} * params[${r(d)}u]`);return[`// karume strided copy (rank ${ue}, ${t}, generated)`,"@group(0) @binding(0) var<storage, read> params: array<u32>;",`@group(0) @binding(1) var<storage, read> src: array<${t}>;`,`@group(0) @binding(2) var<storage, read_write> out: array<${t}>;`,"",`@compute @workgroup_size(${Wo})`,"fn main(","  @builtin(global_invocation_id) gid: vec3<u32>,","  @builtin(num_workgroups) nwg: vec3<u32>,",") {","  let n = params[0u];",`  let stride = nwg.x * ${Wo}u;`,"  var i = gid.x;","  while (i < n) {",...a,`    let src_index = params[${o}u] + ${s.join(" + ")};`,"    out[i] = src[src_index];","    i = i + stride;","  }","}",""].join(`
`)},Vr=(e,t)=>{if(e.length<1||e.length>ue)throw new $(`strided params: ${t} rank ${e.length} is outside 1..${ue}`)},Ga=e=>{let t=new Array(e.length).fill(0),n=1;for(let r=e.length-1;r>=0;r-=1)t[r]=n,n*=e[r];return t},Gd=(e,t)=>{if(Vr(e,"permute input"),t.length!==e.length)throw new $(`strided params: permute dims [${t.join(",")}] do not match input rank ${e.length}`);let n=Ga(e);return t.map(r=>{let o=n[r];if(o===void 0)throw new $(`strided params: permute dims contain out-of-range axis ${r}`);return o})},nT={src:"expand input",out:"expand output"},Tu=(e,t,n=nT)=>{if(Vr(e,n.src),Vr(t,n.out),t.length<e.length)throw new $(`strided params: ${n.out} rank ${t.length} is less than ${n.src} rank ${e.length}`);let r=Ga(e),o=t.length-e.length;return t.map((a,s)=>s<o||e[s-o]===1?0:r[s-o])},jS=e=>(Vr(e,"slice input"),Ga(e)),zS=(e,t,n)=>{if(Vr(e,"slice input"),!Number.isSafeInteger(t)||t<0||t>=e.length)throw new $(`strided params: slice dim ${t} is outside input rank ${e.length}`);if(!Number.isSafeInteger(n)||n<0||n>e[t])throw new $(`strided params: slice start ${n} is outside axis ${t} (length ${e[t]})`);return n*Ga(e)[t]},qS=e=>(Vr(e,"sym_prefix_slice input"),Ga(e)),KS=(e,t,n,r)=>{if(Vr(e,r.shape),t.length!==e.length)throw new $(`strided params: stride count ${t.length} does not match ${r.rank} rank ${e.length}`);let o=e.reduce((i,d)=>i*d,1);E("strided params",{...Object.fromEntries(e.map((i,d)=>[`dims[${d}]`,i])),...Object.fromEntries(t.map((i,d)=>[`strides[${d}]`,i])),n:o,offset:n});let a=ue-e.length,s=new Uint32Array(2+2*ue);s[0]=o;for(let i=0;i<ue;i+=1)s[1+i]=i<a?1:e[i-a],s[1+ue+i]=i<a?0:t[i-a];return s[1+2*ue]=n,s},Md=(e,t,n)=>KS(e,t,n,{shape:"strided output",rank:"output"}),Td=256,VS=e=>`strided_write:v1:${Cu(e)}:r${ue}:wg${Td}`,HS=e=>{let t=US[Cu(e)],n=i=>1+i,r=i=>1+ue+i,o=1+2*ue,a=["    var rem = i;"];for(let i=ue-1;i>=1;i-=1)a.push(`    let c${i} = rem % params[${n(i)}u]; rem = rem / params[${n(i)}u];`);a.push("    let c0 = rem;");let s=Array.from({length:ue},(i,d)=>`c${d} * params[${r(d)}u]`);return[`// karume strided write (rank ${ue}, ${t}, generated)`,"@group(0) @binding(0) var<storage, read> params: array<u32>;",`@group(0) @binding(1) var<storage, read> src: array<${t}>;`,`@group(0) @binding(2) var<storage, read_write> out: array<${t}>;`,"",`@compute @workgroup_size(${Td})`,"fn main(","  @builtin(global_invocation_id) gid: vec3<u32>,","  @builtin(num_workgroups) nwg: vec3<u32>,",") {","  let n = params[0u];",`  let stride = nwg.x * ${Td}u;`,"  var i = gid.x;","  while (i < n) {",...a,`    let out_index = params[${o}u] + ${s.join(" + ")};`,"    out[out_index] = src[i];","    i = i + stride;","  }","}",""].join(`
`)},YS=(e,t,n)=>KS(e,t,n,{shape:"strided write input",rank:"input"}),QS=e=>(Vr(e,"cat output"),Ga(e)),XS=(e,t,n)=>{if(Vr(e,"cat output"),!Number.isSafeInteger(t)||t<0||t>=e.length)throw new $(`strided params: cat dim ${t} is outside output rank ${e.length}`);if(!Number.isSafeInteger(n)||n<0||n>e[t])throw new $(`strided params: cat write position ${n} is outside axis ${t} (length ${e[t]})`);return n*Ga(e)[t]};var L=e=>e.reduce((t,n)=>t*n,1),Iu=(e,t,n)=>{let r=Math.max(e.length,t.length),o=[];for(let a=0;a<r;a+=1){let s=e[e.length-r+a]??1,i=t[t.length-r+a]??1;if(s===i||i===1)o.push(s);else if(s===1)o.push(i);else throw new R(`${n}: shapes [${e.join(",")}] and [${t.join(",")}] cannot be broadcast right-aligned`)}return o},Uo=(e,t,n)=>{if(e<1||e>ue)throw new R(`${n}: ${t} rank ${e} is outside 1..${ue} (the limit of the strided kernels)`)},ZS=(e,t,n)=>{if(e.declared===void 0)throw new R(`${n}: op '${t.name}' output shape is the declared target shape (ShapeContext.declared is required)`);return e.declared},se=e=>[e],yh=e=>e.states!==void 0&&Object.keys(e.states).length>0,Ld=(e,t,n)=>{let r=e.states;if(r===void 0||!Object.hasOwn(r,t))throw new R(`${n}: states field has no '${t}'`);let o=r[t],a=e.stateShapes?.get(o);if(a===void 0)throw new R(`${n}: state slot '${o}' shape is not resolved (running a node that references state requires a GenerationContext)`);return{name:o,shape:a}},hh=(e,t,n,r)=>{let o=`state slot '${e.name}' [${e.shape.join(",")}] / input [${t.join(",")}]`;if(e.shape.length!==4)throw new R(`${r}: ${o} \u2014 the slot must be rank-4 [B,Hkv,C,D]`);if(e.shape[0]!==t[0]||e.shape[1]!==t[1]||e.shape[3]!==t[3])throw new R(`${r}: ${o} \u2014 slot and input B / Hkv / D mismatch`);if(n!==void 0&&n>e.shape[2])throw new R(`${r}: ${o} \u2014 attrs.window ${n} exceeds the slot capacity ${e.shape[2]}`)},JS=(e,t,n)=>e.readonlyArity!==void 0&&yh(t)&&fn(t.attrs??{},n),rT=(e,t,n)=>{let r=Ld(t,"k",n),o=Ld(t,"v",n),a=`q [${e.join(",")}] / slot '${r.name}' [${r.shape.join(",")}]`;if(e.length!==4)throw new R(`${n}: readonly attention accepts only rank-4 q[B,H,1,D]: [${e.join(",")}]`);if(r.shape.length!==4||o.shape.length!==4)throw new R(`${n}: readonly attention slots must be rank-4 [B,Hkv,C,D] ${a} / slot '${o.name}' [${o.shape.join(",")}]`);if(r.shape.some((d,c)=>d!==o.shape[c]))throw new R(`${n}: readonly attention k / v slots differ in shape ('${r.name}' [${r.shape.join(",")}] / '${o.name}' [${o.shape.join(",")}])`);if(e[0]!==r.shape[0]||e[3]!==r.shape[3])throw new R(`${n}: readonly attention B / D mismatch ${a}`);if(e[0]<1)throw new R(`${n}: readonly attention B is not positive ${a}`);let s=r.shape[1];if(s<1||e[1]<s||e[1]%s!==0)throw new R(`${n}: readonly attention H ${e[1]} is not a positive integer multiple of Hkv ${s} (GQA needs H % Hkv == 0 and H \u2265 Hkv \u2265 1) ${a}`);if(e[2]!==1)throw new R(`${n}: readonly attention needs q M (axis 2) of exactly 1 (${e[2]}) \u2014 it reads only the one row at logical position P\u22121`);let i=Wt(t.attrs??{},n);if(i!==void 0&&i>r.shape[2])throw new R(`${n}: ${a} \u2014 attrs.window ${i} exceeds the slot capacity ${r.shape[2]}`);return[...e]},oT=(e,t,n)=>{let[r,o,a,s,i]=t,d=`q [${r.join(",")}] / k [${o.join(",")}] / v [${a.join(",")}] / g [${s.join(",")}] / beta [${i.join(",")}]`;if(r.length!==4||o.length!==4||a.length!==4||s.length!==3||i.length!==3)throw new R(`${n}: ${e.name} expects q[B,T,Hk,dk] / k[B,T,Hk,dk] / v[B,T,Hv,dv] / g[B,T,Hv] / beta[B,T,Hv] (rank 4/4/4/3/3): ${d}`);let[c,l,u,p]=r,[,,f,m]=a;if(o.some((g,y)=>g!==r[y]))throw new R(`${n}: ${e.name} k must have q's shape [B,T,Hk,dk]: ${d}`);if(a[0]!==c||a[1]!==l)throw new R(`${n}: ${e.name} B / T of v differ from q: ${d}`);for(let[g,y]of[["g",s],["beta",i]])if(y[0]!==c||y[1]!==l||y[2]!==f)throw new R(`${n}: ${e.name} ${g} should be [B,T,Hv] = [${c},${l},${f}]: ${d}`);if(c<1||l<1||p<1||m<1)throw new R(`${n}: ${e.name} needs B, T, dk and dv of at least 1 (B ${c} / T ${l} / dk ${p} / dv ${m}): ${d}`);if(u<1||f<u||f%u!==0)throw new R(`${n}: ${e.name} Hv ${f} is not a positive integer multiple of Hk ${u} (the head broadcast needs Hv % Hk == 0 and Hv \u2265 Hk \u2265 1): ${d}`);return[c,l,f,m]},aT=(e,t,n)=>{let[r,o,a]=t,s=`x [${r.join(",")}] / index [${o.join(",")}] / weight [${a.join(",")}]`;if(r.length!==2&&r.length!==3||o.length!==2||a.length!==3)throw new R(`${n}: ${e.name} expects x[T,in] or x[T,k,in] / index[T,k] / weight[E,out,in] (rank 2 or 3 / 2 / 3): ${s}`);let[i,d]=o,[c,l,u]=a;if(c<1||l<1||u<1||d<1)throw new R(`${n}: ${e.name} needs E, out, in and k of at least 1 (E ${c} / out ${l} / in ${u} / k ${d}): ${s}`);if(r[0]!==i)throw new R(`${n}: ${e.name} T of x differs from index's: ${s}`);if(r.length===3&&r[1]!==d)throw new R(`${n}: ${e.name} per-pick x has ${r[1]} rows per token, index has k = ${d}: ${s}`);if(r[r.length-1]!==u)throw new R(`${n}: ${e.name} input feature count of x differs from the weight's in: ${s}`);return[i,d,l]},bh=(e,t,n,r={})=>{if(JS(e,r,n)){if(t.length!==Ru)throw new R(`${n}: readonly attention takes exactly ${Ru} input shapes (${t.length} given)`)}else Ou(e,t.length,"input shape count",n);switch(e.kind){case"unary":return Od(e,r.attrs??{},n),se([...t[0]]);case"cast":return se([...t[0]]);case"binary":return se(Iu(t[0],t[1],`${n} (${e.name})`));case"where":{let[o,a,s]=t,i=`${n} (${e.name})`;return se(Iu(Iu(o,a,i),s,i))}case"cumsum":{let o=t[0],a=dh(r.attrs??{},n);if(o.length<1||a!==o.length-1)throw new R(`${n}: cumsum accepts only the last dimension (attrs.dim=${a} / input [${o.join(",")}])`);return se([...o])}case"matmul":{let[o,a]=t;if(o.length!==2||a.length!==2)throw new R(`${n}: matmul accepts only rank-2 \xD7 rank-2 ([${o.join(",")}] \xD7 [${a.join(",")}])`);if(o[1]!==a[0])throw new R(`${n}: matmul contraction dimension mismatch [${o.join(",")}] \xD7 [${a.join(",")}]`);return se([o[0],a[1]])}case"bmm":{let[o,a]=t;if(o.length!==3||a.length!==3)throw new R(`${n}: bmm accepts only rank-3 \xD7 rank-3 (rank-2 is matmul): [${o.join(",")}] \xD7 [${a.join(",")}]`);if(o[0]!==a[0])throw new R(`${n}: bmm batch dimension mismatch [${o.join(",")}] \xD7 [${a.join(",")}]`);if(o[2]!==a[1])throw new R(`${n}: bmm contraction dimension mismatch [${o.join(",")}] \xD7 [${a.join(",")}]`);return se([o[0],o[1],a[2]])}case"gather":{let[o,a]=t;if(o.length===0||a.length!==o.length)throw new R(`${n}: gather needs src and index of the same rank (1 or more): [${o.join(",")}] / [${a.join(",")}]`);let s=o.findIndex((i,d)=>d<o.length-1&&i!==a[d]);if(s>=0)throw new R(`${n}: gather leading dimension ${s} mismatch [${o.join(",")}] / [${a.join(",")}]`);return se([...a])}case"rowReduce":{let o=t[0];if(o.length===0)throw new R(`${n}: reduce input must be rank 1 or more (a scalar cannot be reduced)`);let a=_d(r.attrs??{},n);if(a>=o.length)throw new R(`${n}: op '${e.name}' attrs.dim=${a} is out of range for rank ${o.length}`);if(o[a]===0&&e.name!=="sum")throw new R(`${n}: op '${e.name}' cannot reduce an axis of length 0`);return se([...o.slice(0,a),...o.slice(a+1)])}case"argmax":{let o=t[0];if(o.length===0)throw new R(`${n}: argmax input must be rank 1 or more (a scalar cannot be reduced)`);let a=o.length-1;if(o[a]===0)throw new R(`${n}: argmax cannot reduce a last dimension of length 0`);return se([...o.slice(0,a),1])}case"topk":{let o=t[0];if(o.length===0)throw new R(`${n}: topk input must be rank 1 or more (a scalar cannot be reduced)`);let a=o.length-1,s=Kr(r.attrs??{},n);if(s>o[a])throw new R(`${n}: topk attrs.k=${s} exceeds the last dimension ${o[a]} (input [${o.join(",")}])`);let i=[...o.slice(0,a),s];return[i,[...i]]}case"reshape":{let o=ZS(r,e,n),a=t[0];if(L(a)!==L(o))throw new R(`${n}: reshape element count mismatch [${a.join(",")}] \u2192 [${o.join(",")}]`);return se([...o])}case"expand":{let o=ZS(r,e,n),a=t[0];if(Uo(a.length,"expand input",n),Uo(o.length,"expand output",n),o.length<a.length)throw new R(`${n}: expand cannot lower the rank [${a.join(",")}] \u2192 [${o.join(",")}]`);let s=o.length-a.length;return a.forEach((i,d)=>{if(i!==1&&i!==o[s+d])throw new R(`${n}: expand cannot expand dimension ${d} (${i}), which is not of length 1, to ${o[s+d]}`)}),se([...o])}case"slice":{let o=t[0];Uo(o.length,"slice input",n);let{dim:a,start:s,end:i}=Gn(r.attrs??{},n);if(a>=o.length)throw new R(`${n}: slice dim ${a} is outside input rank ${o.length}`);if(i>o[a])throw new R(`${n}: slice end ${i} exceeds axis ${a} length ${o[a]}`);if(s>i)throw new R(`${n}: slice start ${s} exceeds end ${i}`);let d=[...o];return d[a]=i-s,se(d)}case"cat":{let o=Sr(r.attrs??{},n),a=t[0];if(Uo(a.length,"cat input",n),o>=a.length)throw new R(`${n}: cat dim ${o} is outside input rank ${a.length}`);let s=0;t.forEach((d,c)=>{if(d.length!==a.length)throw new R(`${n}: cat input ${c} rank ${d.length} differs from input 0 rank ${a.length}`);d.forEach((l,u)=>{if(u!==o&&l!==a[u])throw new R(`${n}: cat input ${c} [${d.join(",")}] differs from input 0 [${a.join(",")}] on axis ${u} (the concatenation axis is ${o})`)}),s+=d[o]});let i=[...a];return i[o]=s,se(i)}case"pad":{let o=t[0];if(o.length<1)throw new R(`${n}: pad input must be rank 1 or more (it needs a last dimension)`);let{left:a,right:s}=vd(r.attrs??{},n),i=[...o];return i[i.length-1]=o[o.length-1]+a+s,se(i)}case"flip":{let o=t[0],a=Oa(r.attrs??{},n);if(o.length<1||a>=o.length)throw new R(`${n}: flip dim ${a} is outside input rank ${o.length}`);return se([...o])}case"symPrefixSlice":{let o=t[0];Uo(o.length,"sym_prefix_slice input",n);let{sym:a,slices:s}=Sd(r.attrs??{},n),i=r.bindings;if(i===void 0||!Object.hasOwn(i,a))throw new R(`${n}: sym_prefix_slice sym '${a}' is not bound (ShapeContext.bindings)`);let d=i[a],c=[...o];for(let l of s){if(l.dim>=o.length)throw new R(`${n}: sym_prefix_slice dim ${l.dim} is outside input rank ${o.length}`);let u=l.coeff*d+l.offset;if(u>o[l.dim])throw new R(`${n}: sym_prefix_slice prefix length ${l.coeff}\xB7${a}+${l.offset}=${u} exceeds the constant dimension ${o[l.dim]} (Tmax exceeded)`);c[l.dim]=u}return se(c)}case"linear":{let[o,a,s]=t;if(o.length<1||a.length!==2||s.length!==1)throw new R(`${n}: linear expects x[\u2026,in] \xD7 W[out,in] + b[out] (rank \u2265 1 / 2 / 1): [${o.join(",")}] / [${a.join(",")}] / [${s.join(",")}]`);let[i,d]=a;if(o[o.length-1]!==d)throw new R(`${n}: linear input feature count mismatch [${o.join(",")}] \xD7 [${a.join(",")}]`);if(s[0]!==i)throw new R(`${n}: linear bias length ${s[0]} differs from the output feature count ${i}`);return se([...o.slice(0,-1),i])}case"layerNorm":{let[o,a,s]=t,{normalizedShape:i}=Lo(r.attrs??{},n);if(o.length<1||o[o.length-1]!==i[0])throw new R(`${n}: layer_norm normalized_shape [${i.join(",")}] differs from the last dimension of input [${o.join(",")}]`);for(let[d,c]of[["weight",a],["bias",s]])if(c.length!==1||c[0]!==i[0])throw new R(`${n}: layer_norm ${d} [${c.join(",")}] differs from normalized_shape [${i.join(",")}]`);return se([...o])}case"staticQuantize":return Yn(r.attrs??{},n),se([...t[0]]);case"rmsNorm":{let[o,a]=t;if(qr(r.attrs??{},n),o.length<1)throw new R(`${n}: rms_norm input must be rank 1 or more (it needs a last dimension)`);let s=o[o.length-1];if(s===0)throw new R(`${n}: rms_norm cannot normalise an axis of length 0`);if(a.length!==1||a[0]!==s)throw new R(`${n}: rms_norm weight [${a.join(",")}] does not match input [${o.join(",")}]: expected rank-1 of the last dimension length ${s}`);return se([...o])}case"conv2d":{let[o,a,s]=t,{stride:i,padding:d,dilation:c,groups:l}=Ad(r.attrs??{},n);if(o.length!==4||a.length!==4||s.length!==1)throw new R(`${n}: conv2d expects x[B,Cin,H,W] / W[Cout,Cin/groups,Kh,Kw] / b[Cout] (rank 4 / 4 / 1): [${o.join(",")}] / [${a.join(",")}] / [${s.join(",")}]`);let[,u]=o,[p,f]=a;if(u%l!==0||p%l!==0)throw new R(`${n}: conv2d groups ${l} does not divide Cin ${u} / Cout ${p}`);if(f!==u/l)throw new R(`${n}: conv2d weight should be [Cout, Cin/groups, Kh, Kw] (Cin/groups = ${u/l}) but is [${a.join(",")}] (x is [${o.join(",")}] / groups ${l})`);if(s[0]!==p)throw new R(`${n}: conv2d bias length ${s[0]} differs from the output channels ${p}`);let m=(g,y)=>{let h=o[2+g],b=a[2+g];if(b<1)throw new R(`${n}: conv2d kernel length K${y.toLowerCase()} must be a positive integer (weight [${a.join(",")}])`);let k=h+2*d[g]-c[g]*(b-1)-1;if(k<0)throw new R(`${n}: conv2d input ${y} ${h} (padding ${d[g]}) is shorter than the kernel span with dilation ${c[g]}: ${c[g]*(b-1)+1}`);return Math.floor(k/i[g])+1};return se([o[0],p,m(0,"H"),m(1,"W")])}case"conv3d":{let[o,a,s]=t,{stride:i,padding:d,dilation:c,groups:l}=Do(r.attrs??{},n);if(o.length!==4||a.length!==5||s.length!==1)throw new R(`${n}: conv3d expects x[Cin,T,H,W] / W[Cout,Cin/groups,Kt,Kh,Kw] / b[Cout] (rank 4 / 5 / 1 \u2014 x is unbatched): [${o.join(",")}] / [${a.join(",")}] / [${s.join(",")}]`);let[u]=o,[p,f]=a;if(u%l!==0||p%l!==0)throw new R(`${n}: conv3d groups ${l} does not divide Cin ${u} / Cout ${p}`);if(f!==u/l)throw new R(`${n}: conv3d weight should be [Cout, Cin/groups, Kt, Kh, Kw] (Cin/groups = ${u/l}) but is [${a.join(",")}] (x is [${o.join(",")}] / groups ${l})`);if(s[0]!==p)throw new R(`${n}: conv3d bias length ${s[0]} differs from the output channels ${p}`);let m=(g,y)=>{let h=o[1+g],b=a[2+g];if(b<1)throw new R(`${n}: conv3d kernel length K${y.toLowerCase()} must be a positive integer (weight [${a.join(",")}])`);let k=h+2*d[g]-c[g]*(b-1)-1;if(k<0)throw new R(`${n}: conv3d input ${y} ${h} (padding ${d[g]}) is shorter than the kernel span with dilation ${c[g]}: ${c[g]*(b-1)+1}`);return Math.floor(k/i[g])+1};return se([p,m(0,"T"),m(1,"H"),m(2,"W")])}case"softmax":case"safeSoftmax":{let o=t[0],a=xd(r.attrs??{},n);if(o.length<1||a!==o.length-1)throw new R(`${n}: ${e.name} accepts only the last dimension (attrs.dim=${a} / input [${o.join(",")}])`);if(o[o.length-1]===0)throw new R(`${n}: ${e.name} cannot reduce an axis of length 0`);return se([...o])}case"attention":{if(Ba(r.attrs??{},n),yh(r)&&Hn(r.attrs??{},n)!==void 0)throw new R(`${n}: states-form attention takes no band (its columns follow the causal rule and window)`);if(JS(e,r,n))return se(rT(t[0],r,n));let[o,a,s,i]=t,d=`[${o.join(",")}] / [${a.join(",")}] / [${s.join(",")}]`;if(o.length!==4||a.length!==4||s.length!==4)throw new R(`${n}: attention accepts only rank-4 q[B,H,M,D] / k[B,Hkv,N,D] / v[B,Hkv,N,D]: ${d}`);if(o[0]!==a[0]||o[0]!==s[0])throw new R(`${n}: attention axis 0 (B) mismatch ${d}`);if(o[0]<1)throw new R(`${n}: attention B ${o[0]} is not positive ${d}`);if(a[1]!==s[1])throw new R(`${n}: attention Hkv (axis 1 of k / v) mismatch ${d}`);if(a[1]<1)throw new R(`${n}: attention Hkv ${a[1]} is not positive (H must be a positive integer multiple of Hkv \u2014 GQA needs H % Hkv == 0 and H \u2265 Hkv \u2265 1) ${d}`);if(o[1]!==a[1]&&(o[1]<a[1]||o[1]%a[1]!==0))throw new R(`${n}: attention H ${o[1]} is not a positive integer multiple of Hkv ${a[1]} (GQA needs H % Hkv == 0 and H \u2265 Hkv) ${d}`);if(o[3]!==a[3]||o[3]!==s[3])throw new R(`${n}: attention D (axis 3) mismatch ${d}`);if(yh(r)){if(i!==void 0)throw new R(`${n}: states-form attention takes no mask (causal is fixed) ${d} + mask [${i.join(",")}]`);if(a[2]!==o[2]||s[2]!==o[2])throw new R(`${n}: states-form attention needs the same M (axis 2) in q / k / v ${d}`);if(o[2]<1)throw new R(`${n}: states-form attention cannot handle a chunk with M = 0 ${d}`);let c=Wt(r.attrs??{},n),l=Ld(r,"k",n),u=Ld(r,"v",n);if(l.shape.length!==u.shape.length||l.shape.some((p,f)=>p!==u.shape[f]))throw new R(`${n}: attention k / v slots differ in shape ('${l.name}' [${l.shape.join(",")}] / '${u.name}' [${u.shape.join(",")}])`);return hh(l,a,c,n),hh(u,s,c,n),se([...o])}if(a[2]!==s[2])throw new R(`${n}: attention N (axis 2 of k / v) mismatch ${d}`);if(a[2]===0)throw new R(`${n}: attention cannot reduce an N of length 0 ${d}`);if(o[2]<1)throw new R(`${n}: attention cannot handle a q with M = 0 ${d}`);if(i!==void 0){let c=`${d} + mask [${i.join(",")}]`;if(i.length!==4||i[0]!==1||i[1]!==1)throw new R(`${n}: attention mask must be rank-4 [1,1,M,N] (B / H always broadcast): ${c}`);if(i[2]!==o[2]||i[3]!==a[2])throw new R(`${n}: attention mask M / N do not match q / k ${c}`);if(Hn(r.attrs??{},n)!==void 0)throw new R(`${n}: attention declares attrs.band and an additive mask together (one way to hide key columns per node) ${c}`)}return Hn(r.attrs??{},n),se([...o])}case"stateAppend":{let o=t[0];if(o.length!==4)throw new R(`${n}: state_append input must be rank-4 [B,Hkv,M,D]: [${o.join(",")}]`);let a=Wt(r.attrs??{},n);return hh(Ld(r,"slot",n),o,a,n),[]}case"embedding":{let[o,a]=t;if(o.length!==2)throw new R(`${n}: embedding weight must be rank-2 [V,H]: [${o.join(",")}]`);if(a.length<1)throw new R(`${n}: embedding index must be rank 1 or more (there is no scalar index)`);return se([...a,o[1]])}case"maskedFill":{let[o,a]=t;if(Uo(o.length,"masked_fill x",n),Uo(a.length,"masked_fill mask",n),a.length>o.length)throw new R(`${n}: masked_fill mask rank ${a.length} exceeds x rank ${o.length} (mask broadcasts right-aligned only)`);let s=o.length-a.length;return a.forEach((i,d)=>{if(i!==1&&i!==o[s+d])throw new R(`${n}: masked_fill mask [${a.join(",")}] cannot be broadcast right-aligned to x [${o.join(",")}] (dimension ${d})`)}),se([...o])}case"conv1d":{let[o,a,s]=t,{stride:i,padding:d,dilation:c,groups:l}=Ta(r.attrs??{},n);if(o.length!==3||a.length!==3||s.length!==1)throw new R(`${n}: conv1d expects x[B,Cin,L] / W[Cout,Cin/groups,K] / b[Cout] (rank 3 / 3 / 1): [${o.join(",")}] / [${a.join(",")}] / [${s.join(",")}]`);let[,u,p]=o,[f,m,g]=a;if(u%l!==0||f%l!==0)throw new R(`${n}: conv1d groups ${l} does not divide Cin ${u} / Cout ${f}`);if(m!==u/l)throw new R(`${n}: conv1d weight should be [Cout, Cin/groups, K] (Cin/groups = ${u/l}) but is [${a.join(",")}] (x is [${o.join(",")}] / groups ${l})`);if(s[0]!==f)throw new R(`${n}: conv1d bias length ${s[0]} differs from the output channels ${f}`);if(g<1)throw new R(`${n}: conv1d kernel length K must be a positive integer (weight [${a.join(",")}])`);let y=p+2*d-c*(g-1)-1;if(y<0)throw new R(`${n}: conv1d input length ${p} (padding ${d}) is shorter than the kernel span with dilation ${c}: ${c*(g-1)+1}`);return se([o[0],f,Math.floor(y/i)+1])}case"convTranspose1d":{let[o,a,s]=t,{stride:i,padding:d}=Pd(r.attrs??{},n);if(o.length!==3||a.length!==3||s.length!==1)throw new R(`${n}: conv_transpose1d expects x[B,Cin,L] / W[Cin,Cout,K] / b[Cout] (rank 3 / 3 / 1): [${o.join(",")}] / [${a.join(",")}] / [${s.join(",")}]`);let[,c,l]=o,[u,p,f]=a;if(u!==c)throw new R(`${n}: conv_transpose1d weight should be [Cin, Cout, K] (Cin = ${c}) but is [${a.join(",")}] (x is [${o.join(",")}])`);if(s[0]!==p)throw new R(`${n}: conv_transpose1d bias length ${s[0]} differs from the output channels ${p}`);if(2*d!==f-i)throw new R(`${n}: conv_transpose1d accepts only the form 2\xB7padding == K \u2212 stride (K ${f} / stride ${i} / padding ${d} \u2014 otherwise the output length is not L\xB7stride)`);return se([o[0],p,l*i])}case"deformConv2d":{let[o,a,s,i,d]=t,{padding:c}=Rd(r.attrs??{},n);if(o.length!==4||a.length!==4||s.length!==4||i.length!==4||d.length!==1)throw new R(`${n}: deform_conv2d expects x[B,Cin,H,W] / W[Cout,Cin,Kh,Kw] / offset[B,2\xB7Kh\xB7Kw,Hout,Wout] / mask[B,Kh\xB7Kw,Hout,Wout] / b[Cout] (rank 4/4/4/4/1): [${o.join(",")}] / [${a.join(",")}] / [${s.join(",")}] / [${i.join(",")}] / [${d.join(",")}]`);let[l,u]=o,[p,f,m,g]=a;for(let[x,v]of[["batch",l],["channels_in",u],["channels_out",p],["height_in",o[2]],["width_in",o[3]],["kernel_h",m],["kernel_w",g]])if(v<1)throw new R(`${n}: deform_conv2d ${x} must be a positive integer (x [${o.join(",")}] / W [${a.join(",")}])`);if(f!==u)throw new R(`${n}: deform_conv2d weight should be [Cout, Cin, Kh, Kw] (Cin = ${u}) but is [${a.join(",")}] (x is [${o.join(",")}])`);if(d[0]!==p)throw new R(`${n}: deform_conv2d bias length ${d[0]} differs from the output channels ${p}`);let y=(x,v)=>{let S=a[2+x],_=o[2+x]+2*c[x]-(S-1);if(_<1)throw new R(`${n}: deform_conv2d input ${v} ${o[2+x]} (padding ${c[x]}) is shorter than the kernel span ${S}`);return _},h=y(0,"H"),b=y(1,"W"),k=m*g;for(let[x,v,S]of[["offset",s,2*k],["mask",i,k]])if(v[0]!==l||v[1]!==S||v[2]!==h||v[3]!==b)throw new R(`${n}: deform_conv2d ${x} should be [${l},${S},${h},${b}] (offset_groups = 1) but is [${v.join(",")}]`);return se([l,p,h,b])}case"upsampleBilinear2d":{let o=t[0],{outputSize:a}=ch(r.attrs??{},n);if(o.length!==4)throw new R(`${n}: upsample_bilinear2d accepts only x[B,C,H,W] (rank 4): [${o.join(",")}]`);for(let[s,i]of[["H",2],["W",3]])if(o[i]===0)throw new R(`${n}: upsample_bilinear2d cannot interpolate a spatial axis ${s} of length 0 ([${o.join(",")}])`);return se([o[0],o[1],a[0],a[1]])}case"groupNorm":{let[o,a,s]=t,{groups:i}=Ca(r.attrs??{},n);if(o.length<2)throw new R(`${n}: group_norm expects x[N,C,\u2026] (rank 2 or more): [${o.join(",")}]`);if(o.some(c=>c===0))throw new R(`${n}: group_norm cannot normalise an input with an axis of length 0 ([${o.join(",")}])`);let d=o[1];if(d%i!==0)throw new R(`${n}: group_norm num_groups ${i} does not divide the channels ${d} ([${o.join(",")}])`);for(let[c,l]of[["weight",a],["bias",s]])if(l.length!==1||l[0]!==d)throw new R(`${n}: group_norm ${c} [${l.join(",")}] is not [C] for input [${o.join(",")}]`);return se([...o])}case"gruScan":{let[o,a,s,i]=t;if(o.length!==3||a.length!==2||s.length!==2||i.length!==1)throw new R(`${n}: ${e.name} expects gi[T,N,3H] / h0[N,H] / W_hh[3H,H] / b_hh[3H] (rank 3/2/2/1): [${o.join(",")}] / [${a.join(",")}] / [${s.join(",")}] / [${i.join(",")}]`);let[d,c,l]=o,[u,p]=a;if(p<1||p>256)throw new R(`${n}: ${e.name} hidden width H ${p} is outside 1..${256} (h0 [${a.join(",")}] \u2014 the limit of the one-lane-per-hidden-unit assignment)`);if(c!==u)throw new R(`${n}: ${e.name} batch differs between gi [${o.join(",")}] and h0 [${a.join(",")}]`);if(l!==3*p)throw new R(`${n}: ${e.name} gi last dimension ${l} is not 3\xB7H (H = ${p}) (the gates are r / z / n, three in all)`);if(s[0]!==3*p||s[1]!==p)throw new R(`${n}: ${e.name} W_hh should be [3H, H] = [${3*p},${p}] but is [${s.join(",")}]`);if(i[0]!==3*p)throw new R(`${n}: ${e.name} b_hh length ${i[0]} differs from 3\xB7H = ${3*p}`);return se([d,c,p])}case"gatedDeltaScan":return se(oT(e,t,n));case"expertLinear":return se(aT(e,t,n));case"permute":{let o=t[0];Uo(o.length,"permute input",n);let a=Mo(r.attrs??{},n);if(a.length!==o.length)throw new R(`${n}: permute dims [${a.join(",")}] do not match input rank ${o.length}`);return se(a.map(s=>{if(s>=o.length)throw new R(`${n}: permute dims has an axis outside input rank ${o.length}: ${s}`);return o[s]}))}}};var Nu=class extends Error{constructor(t){super(t),this.name="RuntimeSupportError"}},e1=(e,t)=>{let n=e.inputs.find(r=>r.name===t);return n!==void 0?n.dtype:e.values[t].dtype},iT=(e,t,n)=>{let r=0;for(let o of e.nodes)for(let[a,s]of o.ins.entries())if(s===t){if(n.get(o.op)!==a)return!1;r+=1}return r>0},Gu=(e,t)=>{let n=new Set,r=new Map,o=[];for(let i of e.inputs)t.io.has(i.dtype)||r.set(i.name,i.dtype);e.nodes.forEach((i,d)=>{let c=t.ops.get(i.op);if(c===void 0){n.add(i.op);return}let l=`nodes[${d}] (${i.op})`;i.ins.forEach((p,f)=>{let m=c.slotDtypes[f]??c.dtypes,g=e1(e,p);m.has(g)||r.set(p,g)}),i.outs.forEach((p,f)=>{let m=c.outDtypes[f]??new Set(c.outDtypes.flatMap(y=>[...y])),g=e1(e,p);m.has(g)||r.set(p,g)});let u=Object.keys(i.attrs).filter(p=>!c.attrKeys.has(p)).sort();u.length>0&&o.push(`${l}: ${u.join(", ")}`)});let a=new Map;for(let[i,d]of Object.entries(e.initializers)){if(d.shared!==void 0)continue;let c=Wn(d.storage.codec);if(t.storage.has(c))continue;let l=t.opBoundStorage?.get(c);if(l!==void 0&&iT(e,i,l))continue;let u=a.get(c)??[];u.push(i),a.set(c,u)}if(n.size===0&&r.size===0&&o.length===0&&a.size===0)return;let s=[];if(n.size>0&&s.push(`unsupported op (${n.size}): ${[...n].sort().join(", ")}`),r.size>0){let i=[...r].map(([d,c])=>`value '${d}': ${c}`);s.push(`unsupported semantic dtype (${r.size}): ${i.join(", ")}`)}o.length>0&&s.push(`unimplemented attrs (${o.length}): ${o.join(", ")}`);for(let[i,d]of[...a].sort((c,l)=>c[0].localeCompare(l[0])))s.push(`unsupported storage '${i}' (${d.length}): ${d.sort().join(", ")}`);throw new Nu(`Missing runtime capabilities \u2014 ${s.join(" / ")}`)};var Rt=256,Dd=1024,dT=Dd/Rt,wh=`group_norm_partial:v1:f32:chunk${Dd}:wg${Rt}`,kh=`group_norm_total:v1:f32:wg${Rt}`,$h=`group_norm_apply:v1:f32:wg${Rt}`,t1=`    workgroupBarrier();
    var stride = ${Rt/2}u;
    while (stride > 0u) {
      if (lid < stride) {
        scratch[lid] = scratch[lid] + scratch[lid + stride];
      }
      workgroupBarrier();
      stride = stride / 2u;
    }`,n1=`// karume group_norm partial sums (pass 0: x, pass 1: (x - mean)^2; f32, ${Dd}-element chunks, fixed tree)
struct Params {
  rows: u32,
  length: u32,
  chunks: u32,
  phase: u32,
}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> x: array<f32>;
@group(0) @binding(2) var<storage, read> stats: array<f32>;
@group(0) @binding(3) var<storage, read_write> partial: array<f32>;

var<workgroup> scratch: array<f32, ${Rt}>;

@compute @workgroup_size(${Rt})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid3: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let lid = lid3.x;
  let total = params.rows * params.chunks;
  var p = wid.x;
  while (p < total) {
    let row = p / params.chunks;
    let begin = (p - row * params.chunks) * ${Dd}u;
    let base = row * params.length;
    var mean = 0.0;
    if (params.phase == 1u) {
      mean = stats[2u * row];
    }
    var acc = 0.0;
    for (var k = 0u; k < ${dT}u; k = k + 1u) {
      let i = begin + k * ${Rt}u + lid;
      if (i < params.length) {
        let v = x[base + i];
        if (params.phase == 0u) {
          acc = acc + v;
        } else {
          let d = v - mean;
          acc = acc + d * d;
        }
      }
    }
    scratch[lid] = acc;
${t1}
    if (lid == 0u) {
      partial[p] = scratch[0u];
    }
    // make every read of scratch[0] finish before the next chunk overwrites scratch[lid]
    workgroupBarrier();
    p = p + nwg.x;
  }
}
`,r1=`// karume group_norm totals (pass 0: mean, pass 1: 1 / sqrt(variance + eps); f32, fixed tree)
struct Params {
  rows: u32,
  chunks: u32,
  phase: u32,
  inv_length: f32,
  eps: f32,
}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> partial: array<f32>;
@group(0) @binding(2) var<storage, read_write> stats: array<f32>;

var<workgroup> scratch: array<f32, ${Rt}>;

@compute @workgroup_size(${Rt})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid3: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let lid = lid3.x;
  var row = wid.x;
  while (row < params.rows) {
    let base = row * params.chunks;
    var acc = 0.0;
    var j = lid;
    while (j < params.chunks) {
      acc = acc + partial[base + j];
      j = j + ${Rt}u;
    }
    scratch[lid] = acc;
${t1}
    if (lid == 0u) {
      if (params.phase == 0u) {
        stats[2u * row] = scratch[0u] * params.inv_length;
      } else {
        stats[2u * row + 1u] = 1.0 / sqrt(scratch[0u] * params.inv_length + params.eps);
      }
    }
    // make every read of scratch[0] finish before the next row overwrites scratch[lid]
    workgroupBarrier();
    row = row + nwg.x;
  }
}
`,o1=`// karume group_norm apply ((x - mean) * rstd * weight[c] + bias[c]; f32, grid-stride, full-write)
struct Params {
  count: u32,
  length: u32,
  inner: u32,
  groups: u32,
  per_group: u32,
}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> x: array<f32>;
@group(0) @binding(2) var<storage, read> stats: array<f32>;
@group(0) @binding(3) var<storage, read> weight: array<f32>;
@group(0) @binding(4) var<storage, read> bias: array<f32>;
@group(0) @binding(5) var<storage, read_write> out: array<f32>;

@compute @workgroup_size(${Rt})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid3: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let step = nwg.x * ${Rt}u;
  var e = wid.x * ${Rt}u + lid3.x;
  while (e < params.count) {
    let row = e / params.length;
    let o = e - row * params.length;
    let c = (row % params.groups) * params.per_group + o / params.inner;
    out[e] = (x[e] - stats[2u * row]) * stats[2u * row + 1u] * weight[c] + bias[c];
    e = e + step;
  }
}
`,Mu=(e,t)=>{if(e.length<2||e.some(l=>!Number.isInteger(l)||l<1))throw new $(`group_norm layout: x must be [N,C,\u2026] with positive extents ([${e.join(",")}])`);let[n,r]=e;if(!Number.isInteger(t)||t<1||r%t!==0)throw new $(`group_norm layout: ${t} groups do not divide ${r} channels`);let o=e.slice(2).reduce((l,u)=>l*u,1),a=r/t,s=a*o,i=n*t,d=i*s,c=Math.ceil(s/Dd);return E("group_norm layout",{rows:i,length:s,inner:o,chunks:c,count:d,"rows * chunks":i*c}),{rows:i,length:s,inner:o,groups:t,perGroup:a,chunks:c,count:d}},Lu=e=>({partials:e.rows*e.chunks*4,stats:e.rows*2*4}),a1=(e,t)=>{let n=new Uint32Array(4);return n[0]=e.rows,n[1]=e.length,n[2]=e.chunks,n[3]=t,n},s1=(e,t,n)=>{let r=Go(n);if(r!==void 0)throw new $(`group_norm params: eps must be a finite positive f32 value that rounds to a normal number (at least 2^-126) (${n}, ${r})`);let o=new Uint32Array(8),a=new Float32Array(o.buffer);return o[0]=e.rows,o[1]=e.chunks,o[2]=t,a[3]=1/e.length,a[4]=n,o},i1=e=>{let t=new Uint32Array(8);return t[0]=e.count,t[1]=e.length,t[2]=e.inner,t[3]=e.groups,t[4]=e.perGroup,t};var d1=(e,t,n="f32",r,o,a)=>(vt("linear",e,o),`linear:v${e==="i8"?3:2}:f32:${Mr(t,r,a,Cn("linear",t,n))}${Ve(e)}${Vt(o)}${ys(n)}`),c1=(e,t,n="f32",r,o,a)=>ft({op:"linear",v4:t,weight:e,compute:n,rows:r,weightGroupShift:vt("linear",e,o),geometry:a}),l1=(e,t,n)=>{let r=Ce("linear",e,t,n);return E("linear params",{"m * k":e*n,"n * k":t*n}),r};var Qn=128,Yr=16,u1=4,cT=2**24,lT=2**31-1,Sh={i2:2,i4:8,i8:0},p1={i2:3,i4:15,i8:128},uT={i2:"u32",i4:"vec2<u32>",i8:"vec4<u32>"},pT=e=>e.storage==="i4"?e.groups:1,f1=(e,t)=>e.storage==="i4"?e.groupSize:t,fT=(e,t)=>Math.ceil(f1(e.weight,t)/Yr/e.lanes)*Yr*p1[e.weight.storage]*128,mT=(e,t)=>f1(e,t)*(p1[e.storage]+Sh[e.storage])*128,m1=(e,t)=>{let{weight:n}=e;if(!Number.isSafeInteger(t)||t<=0||t%Yr!==0)return`k must be a positive multiple of ${Yr} (${t})`;if(n.storage==="i4"&&t!==n.groupSize*n.groups)return`k=${t} is not ${n.groups} groups of ${n.groupSize}`;if(fT(e,t)>cT)return`k=${t} lets a lane sum pass 2^24 (no longer exact)`;if(mT(n,t)>lT)return`k=${t} lets a group sum overflow i32`},gT=[{storage:"i2",n:12288,k:1536,lanes:8,rows:4},{storage:"i2",n:1536,k:12288,lanes:16,rows:4},{storage:"i4",groupSize:2048,n:1536,k:2048,lanes:16,rows:4},{storage:"i4",groupSize:4096,n:1536,k:4096,lanes:16,rows:2},{storage:"i4",groupSize:2048,n:1536,k:6144,lanes:8,rows:2}],g1=(e,t,n,r,o)=>{if(n<1||n>8)return;let a=gT.find(d=>d.storage===e&&(d.storage==="i4"?d.groupSize:void 0)===t&&d.n===r&&d.k===o);if(a===void 0)return;let s=a.storage==="i4"?{storage:"i4",groupSize:a.groupSize,groups:o/a.groupSize}:{storage:a.storage},i={weight:s,lanes:a.lanes,rows:a.rows};return h1(s)===void 0&&m1(i,o)===void 0?i:void 0},h1=e=>{if(e.storage!=="i4")return;let{groupSize:t,groups:n}=e;if(!Number.isInteger(Math.log2(t))||t<Yr)return`i4 group_size ${t} is not a power of two that is at least ${Yr}`;if(!Number.isInteger(n)||n<1||n>u1)return`i4 groups ${n} is not in 1..${u1}`},xh=e=>{if(![4,8,16,32].includes(e.lanes)||![1,2,4,8].includes(e.rows))throw new $(`linear_gemv_integer: invalid variant (lanes ${e.lanes}, rows ${e.rows})`);if(e.rows>e.lanes)throw new $("linear_gemv_integer: rows must not exceed lanes (one writer per row)");let t=h1(e.weight);if(t!==void 0)throw new $(`linear_gemv_integer: ${t}`)},y1=e=>e.storage==="i4"?`wi4g${e.groupSize}x${e.groups}`:`w${e.storage}`,Fu=(e,t)=>(xh(e),`linear_gemv_integer:v2:${y1(e.weight)}:l${e.lanes}r${e.rows}${t?":static-quantize:v2":""}`),Wu=(e,t)=>Math.ceil(e/(Qn/t.lanes*t.rows)),hT=(e,t)=>{if(!Number.isFinite(e)||e<=0||Math.fround(e)!==e)throw new $(`linear_gemv_integer: ${t} ${e} must be positive, finite and exactly representable as f32`);return new Uint32Array(Float32Array.of(e).buffer)[0]},Uu=(e,t,n,r,o,a)=>{if(xh(e),!Number.isSafeInteger(t)||t<1||t>8)throw new $(`linear_gemv_integer params: m must be in 1..8 (${t})`);let s=m1(e,r);if(s!==void 0)throw new $(`linear_gemv_integer params: ${s}`);let i=new Uint32Array(a===void 0?8:268);return i.set(Ce("linear",t,n,r)),i[3]=0,i[4]=hT(o,"activation scale"),a!==void 0&&i.set(Dr(t*n,a),8),i},Du=["x","y","z","w"],yT=()=>`
fn srqWord(index: u32) -> u32 { return dims.srq[index >> 2u][index & 3u]; }
fn quantize(bits: u32) -> u32 {
  if (srqWord(258u) != 0u) { return bits; }
  let magnitude = bits & 0x7fffffffu;
  if (magnitude > 0x7f800000u) { return bits | 0x00400000u; }
  let sign = bits & 0x80000000u;
  let cap = select(127u, 128u, sign != 0u);
${$s("srqWord")}
  let guessed = srqWord(129u + min(c_guess, cap));
  if (!off_guess) { return guessed | sign; }
  var lo = 0u;
${[64,32,16,8,4,2,1].map(e=>`  lo += select(0u, ${e}u, magnitude >= srqWord(lo + ${e}u));`).join(`
`)}
  lo += select(0u, 1u, magnitude >= srqWord(128u));
  let level = min(lo, cap);
  return srqWord(129u + level) | sign;
}
`,vh=(e,t,n,r)=>`dot(unpack4x8unorm(${t===0?e:`(${e} >> ${t}u)`} & ${n}), ${r})`,bT=e=>e==="i2"?Du.map((t,n)=>`    let p${n} = vec4<f32>(a0.${t}, a1.${t}, a2.${t}, a3.${t});`):e==="i4"?[0,1].flatMap(t=>{let[n,r]=[`a${2*t}`,`a${2*t+1}`];return[`    let e${t} = vec4<f32>(${n}.x, ${n}.z, ${r}.x, ${r}.z);`,`    let o${t} = vec4<f32>(${n}.y, ${n}.w, ${r}.y, ${r}.w);`]}):[],wT=(e,t)=>{let n=`pw${t}`;return e==="i2"?`round(255.0 * (${[0,1,2,3].map(o=>vh(n,2*o,"0x03030303u",`p${o}`)).join(" + ")}))`:e==="i4"?`round(255.0 * (${[0,1].flatMap(o=>{let a=`${n}.${Du[o]}`;return[vh(a,0,"0x0f0f0f0fu",`e${o}`),vh(a,4,"0x0f0f0f0fu",`o${o}`)]}).join(" + ")}))`:Du.map((r,o)=>`dot(vec4<f32>(unpack4xI8(${n}.${r})), a${o})`).join(" + ")},kT=(e,t)=>{let{storage:n}=e.weight,r=Array.from({length:e.rows},(o,a)=>`    let pw${a} = w[min(col0 + ${a}u, last) * units + unit];`);r.push("    let xe = x[xbase + unit];");for(let o=0;o<4;o++)r.push(`    let a${o} = vec4<f32>(unpack4xI8(xe.${Du[o]}));`);Sh[n]!==0&&r.push(`    asum${t} = asum${t} + dot(a0 + a1 + a2 + a3, vec4<f32>(1.0));`),r.push(...bT(n));for(let o=0;o<e.rows;o++)r.push(`    acc${o}_${t} = acc${o}_${t} + ${wT(n,o)};`);return r.join(`
`)},$T=(e,t)=>{let{weight:n,lanes:r}=e,[o,a]=n.storage==="i4"?[`${t*n.groupSize/Yr}u + lane`,`${(t+1)*n.groupSize/Yr}u`]:["lane","units"];return`  for (var unit = ${o}; unit < ${a}; unit += ${r}u) {
${kT(e,t)}
  }`},ju=(e,t)=>{xh(e);let{weight:n,lanes:r,rows:o}=e,a=pT(n),s=Sh[n.storage],i=o*a,d=i+(s===0?0:a),c=p=>Array.from({length:p},(f,m)=>m),l=p=>n.storage==="i4"?`wscale[col * ${a}u + ${p}u]`:"wscale[col]",u=p=>{let f=`red[(lane * ${a}u + ${p}u) * ${Qn}u + head]`;return s===0?f:`${f} - ${s} * red[${(i+p)*Qn}u + head]`};return`// karume linear gemv integer (${y1(n)}, ${r} lanes x ${o} rows, exact integer sums${t?", SRQ epilogue":""})
struct Dims {
  m: u32,
  n: u32,
  k: u32,
  rounding_mask: u32,
  x_scale: f32,
  pad0: u32,
  pad1: u32,
  pad2: u32,${t?`
  srq: array<vec4<u32>, 65>,`:""}
}
@group(0) @binding(0) var<uniform> dims: Dims;
@group(0) @binding(1) var<storage, read> x: array<vec4<u32>>;
@group(0) @binding(2) var<storage, read> w: array<${uT[n.storage]}>;
@group(0) @binding(3) var<storage, read> bias: array<f32>;
@group(0) @binding(4) var<storage, read_write> out: array<${t?"u32":"f32"}>;
@group(0) @binding(5) var<storage, read> wscale: array<f32>;
${t?yT():""}
var<workgroup> red: array<i32, ${d*Qn}>;

fn rounded(value: f32) -> f32 { return bitcast<f32>(bitcast<u32>(value) ^ dims.rounding_mask); }

// The exact integer to f32 with one correctly rounded add (both parts and the product are exact).
fn integerToF32(value: i32) -> f32 {
  return rounded(f32(value >> 12u) * 4096.0 + f32(value & 0xfff));
}

@compute @workgroup_size(${Qn})
fn main(@builtin(local_invocation_index) lid: u32, @builtin(workgroup_id) wg: vec3<u32>) {
  let lane = lid % ${r}u;
  let col0 = (wg.x * ${Qn/r}u + lid / ${r}u) * ${o}u;
  let units = dims.k / ${Yr}u;
  // Channels past n read the last channel's units (in range) and are never stored.
  let last = dims.n - 1u;
  let xbase = wg.y * units;
${c(a).flatMap(p=>[...c(o).map(f=>`  var acc${f}_${p} = 0.0;`),...s===0?[]:[`  var asum${p} = 0.0;`]]).join(`
`)}
${c(a).map(p=>$T(e,p)).join(`
`)}
  // Every lane sum is an exact integer within 2^24, so the conversions are exact.
${c(a).flatMap(p=>[...c(o).map(f=>`  red[${(f*a+p)*Qn}u + lid] = i32(acc${f}_${p});`),...s===0?[]:[`  red[${(i+p)*Qn}u + lid] = i32(asum${p});`]]).join(`
`)}
  workgroupBarrier();
  for (var width = ${r/2}u; width > 0u; width /= 2u) {
    if (lane < width) {
${c(d).map(p=>`      red[${p*Qn}u + lid] = red[${p*Qn}u + lid] + red[${p*Qn}u + lid + width];`).join(`
`)}
    }
    workgroupBarrier();
  }
  // Lane j < rows of the group stores row j: its groups in ascending order, then the x scale.
  let head = lid - lane;
  let col = col0 + lane;
  if (lane < ${o}u && col < dims.n) {
    // MUST: the first group's term starts the sum. \`rounded(0.0 + rounded(t))\` simplifies to two
    // adjacent XORs that cancel, and Metal then reassociates \`(S \xB7 w_scale) \xB7 x_scale\` (measured on
    // the M2: 1-ulp mismatches on every f32-output case).
    var total = rounded(integerToF32(${u(0)}) * ${l(0)});
${c(a).slice(1).map(p=>`    total = rounded(total + rounded(integerToF32(${u(p)}) * ${l(p)}));`).join(`
`)}
    let scaled = rounded(total * dims.x_scale);
    out[wg.y * dims.n + col] = ${t?"quantize(bitcast<u32>(scaled + bias[col]) ^ dims.rounding_mask)":"scaled + bias[col]"};
  }
}
`};var Qr=128,Ah=16,_h=8,vT=[{n:262144,k:1536,variant:{lanes:8,rows:4}}],b1=(e,t,n,r)=>{if(!(e!=="i2"||t<1||t>_h||r<=0||r%Ah!==0))return vT.find(o=>o.n===n&&o.k===r)?.variant},w1=e=>{if(![4,8,16,32].includes(e.lanes)||![1,2,4,8].includes(e.rows))throw new $(`linear_gemv_planes: invalid variant (lanes ${e.lanes}, rows ${e.rows})`);if(e.rows>e.lanes)throw new $("linear_gemv_planes: rows must not exceed lanes (one writer per row)")},k1=e=>(w1(e),`linear_gemv_planes:v1:wi2:l${e.lanes}r${e.rows}`),$1=(e,t)=>Math.ceil(e/(Qr/t.lanes*t.rows)),v1=(e,t,n)=>{if(!Number.isSafeInteger(e)||e<1||e>_h)throw new $(`linear_gemv_planes params: m must be in 1..${_h} (${e})`);if(!Number.isSafeInteger(n)||n<=0||n%Ah!==0)throw new $(`linear_gemv_planes params: k must be a positive multiple of 16 (${n})`);return Ce("linear",e,t,n)},ST=["x","y","z","w"],xT=(e,t)=>`(fma(vec4<f32>(255.0), unpack4x8unorm(${t===0?`pw${e}`:`(pw${e} >> ${2*t}u)`} & 0x03030303u), vec4<f32>(12582912.0)) - vec4<f32>(12582914.0))`,S1=e=>{w1(e);let{lanes:t,rows:n}=e,r=o=>Array.from({length:o},(a,s)=>s);return`// karume linear gemv planes (i2, f32 activations, ${t} lanes x ${n} rows)
struct Dims {
  m: u32,
  n: u32,
  k: u32,
}
@group(0) @binding(0) var<uniform> dims: Dims;
@group(0) @binding(1) var<storage, read> x: array<vec4<f32>>;
@group(0) @binding(2) var<storage, read> w: array<u32>;
@group(0) @binding(3) var<storage, read> bias: array<f32>;
@group(0) @binding(4) var<storage, read_write> out: array<f32>;
@group(0) @binding(5) var<storage, read> wscale: array<f32>;
var<workgroup> red: array<f32, ${n*Qr}>;

@compute @workgroup_size(${Qr})
fn main(@builtin(local_invocation_index) lid: u32, @builtin(workgroup_id) wg: vec3<u32>) {
  let lane = lid % ${t}u;
  let col0 = (wg.x * ${Qr/t}u + lid / ${t}u) * ${n}u;
  let units = dims.k / ${Ah}u;
  // Channels past n read the last channel's words (in range) and are never stored.
  let last = dims.n - 1u;
  let xbase = wg.y * units * 4u;
${r(n).map(o=>`  let base${o} = min(col0 + ${o}u, last) * units;
  var acc${o} = 0.0;`).join(`
`)}
  for (var unit = lane; unit < units; unit += ${t}u) {
    // The step's loads come first, ahead of its arithmetic, so their latencies overlap.
${r(n).map(o=>`    let pw${o} = w[base${o} + unit];`).join(`
`)}
${r(4).map(o=>`    let a${o} = x[xbase + unit * 4u + ${o}u];`).join(`
`)}
    // Plane p pairs with elements 4b + p of the word: component p of each activation quad.
${ST.map((o,a)=>`    let p${a} = vec4<f32>(a0.${o}, a1.${o}, a2.${o}, a3.${o});`).join(`
`)}
${r(n).map(o=>`    acc${o} = acc${o} + (${r(4).map(a=>`dot(${xT(o,a)}, p${a})`).join(" + ")});`).join(`
`)}
  }
${r(n).map(o=>`  red[${o*Qr}u + lid] = acc${o};`).join(`
`)}
  workgroupBarrier();
  for (var width = ${t/2}u; width > 0u; width /= 2u) {
    if (lane < width) {
${r(n).map(o=>`      red[${o*Qr}u + lid] = red[${o*Qr}u + lid] + red[${o*Qr}u + lid + width];`).join(`
`)}
    }
    workgroupBarrier();
  }
  // Lane j < rows of the group stores row j.
  let head = lid - lane;
  let col = col0 + lane;
  if (lane < ${n}u && col < dims.n) {
    out[wg.y * dims.n + col] = red[lane * ${Qr}u + head] * wscale[col] + bias[col];
  }
}
`};var Wd=xt+1,gt=131072,Fd=2113664,Rh=4294967295,x1=(e,t)=>({xq:Math.max(4,e*(t/4)*4),xs:Math.max(4,e*4)}),Ud="packed_4x8_integer_dot_product",Gs=e=>e.has(Ud),_1=e=>e%N===0,A1=(e,t,n)=>e.skeleton==="vec4"&&t==="i8"&&n%(N*N)===0,R1=(e,t,n=Ft("linear"),r="i8",o,a=!1)=>{if(r!=="i8"&&r!=="i4")throw new $(`linear i8a8: weight storage must be i8 / i4 (${r})`);if(a&&(n.skeleton!=="vec4"||r!=="i8"))throw new $("linear i8a8: the vec4 fill needs a geometry with the vec4 skeleton and i8 weights");return vt("linear i8a8",r,o),`linear:v${r==="i4"?5:4}:i8a8:${wa(n,e)}:${t?"dp4a":"dp4aEmu"}`+(r==="i8"?"":`${Ve(r)}${Vt(o)}`)+(a?":fill16":"")},jo=e=>e?`// integer dot product (WGSL language extension packed_4x8_integer_dot_product); returns **the same integer** as the emulated variant
fn idot(a: u32, b: u32) -> i32 {
  return dot4I8Packed(a, b);
}`:`// emulation of the integer dot product (core WGSL only); returns **the same integer** as dot4I8Packed \u2014
// integer addition is associative and exact, and the intermediates stay at most 4\xB7127\xB7128 = 65,024, so nothing wraps
fn idot(a: u32, b: u32) -> i32 {
  return dot(unpack4xI8(a), unpack4xI8(b));
}`,Ns=e=>e===0?"":` + ${e}u`,_T=e=>{let t=pe(e),n=st(e),r=Array.from({length:Yt(e)},(o,a)=>`  let arow${a} = ${a===0?`wid.y * ${t}u + ar`:`arow0 + ${a*n}u`};
  let arow_base${a} = arow${a} * k4;`).join(`
`);return`  // x tile assignment (${t} rows \xD7 ${ge(e)} packs over ${Tn(e)} threads in ${Yt(e)} rounds)
  let ar = tid / ${ge(e)}u;
  let ap = tid % ${ge(e)}u;
  let sa_at = ap * ${t}u + ar;
${r}`},AT=(e,t="k4")=>{let n=de(e),r=st(e),o=Array.from({length:Qt(e)},(a,s)=>`  let wcol${s} = ${s===0?`wid.x * ${n}u + wc`:`wcol0 + ${s*r}u`};
  let wrow_base${s} = wcol${s} * ${t};`).join(`
`);return`  // W tile assignment (${n} output channels \xD7 ${ge(e)} packs over ${Tn(e)} threads in ${Qt(e)} rounds).
  // Weights are read as [n,k] (the contiguous direction is k = the pack direction, so **no
  // transpose is needed**)
  let wc = tid / ${ge(e)}u;
  let wp = tid % ${ge(e)}u;
  let sb_at = wp * ${n}u + wc;
${o}`},P1=e=>{let t=ge(e),n=st(e),r=Array.from({length:Yt(e)},(o,a)=>`    var av${a} = 0u;
    if (arow${a} < dims.m && apack < k4) {
      av${a} = xq[arow_base${a} + apack];
    }
    sa[sa_at${Ns(a*n)}] = av${a};`).join(`
`);return`    // Zero-fill out of range (dot4I8Packed(0, x) == 0, so the result is exact even with a K
    // remainder)
    let apack = t * ${t}u + ap;
${r}`},RT=e=>{let t=ge(e),n=st(e),r=Array.from({length:Qt(e)},(o,a)=>`    var wv${a} = 0u;
    if (wcol${a} < dims.n && wpack < k4) {
      wv${a} = w[wrow_base${a} + wpack];
    }
    sb[sb_at${Ns(a*n)}] = wv${a};`).join(`
`);return`    let wpack = t * ${t}u + wp;
${r}`},PT=e=>`${P1(e)}
${RT(e)}`,ET=e=>{let t=pe(e),n=de(e),r=Ki(e),o=Hi(e,t).map((s,i)=>`  let arow${i} = wid.y * ${t}u + ar${Ns(s)};
  let arow_base${i} = arow${i} * k16;`).join(`
`),a=Hi(e,n).map((s,i)=>`  let wcol${i} = wid.x * ${n}u + wc${Ns(s)};
  let wrow_base${i} = wcol${i} * k16;`).join(`
`);return`  // k % 16 == 0 on this form, so a row is whole vec4s (16 i8 each)
  let k16 = dims.k / ${N*N}u;
  // x tile assignment (vec4 fill: ${t} rows \xD7 ${r} quads, ${lu(e,t)} slots)
${Ig(e,t,{quad:"aq",row:"ar",at:"sa_at"})}
${o}
  // W tile assignment (vec4 fill: ${n} output channels \xD7 ${r} quads, ${lu(e,n)} slots)
${Ig(e,n,{quad:"wq4",row:"wc",at:"sb_at"})}
${a}`},OT=e=>{let t=pe(e),n=de(e),r=Ki(e),o=Hi(e,t).map((s,i)=>`    var av${i} = vec4<u32>(0u);
    if (arow${i} < dims.m && aquad < k16${Gg(e,t,i,"ar")}) {
      av${i} = xq[arow_base${i} + aquad];
    }
${Ng(e,t,i,{tile:"sa",at:"sa_at",row:"ar",value:`av${i}`},"    ")}`).join(`
`),a=Hi(e,n).map((s,i)=>`    var wv${i} = vec4<u32>(0u);
    if (wcol${i} < dims.n && wquad < k16${Gg(e,n,i,"wc")}) {
      wv${i} = w[wrow_base${i} + wquad];
    }
${Ng(e,n,i,{tile:"sb",at:"sb_at",row:"wc",value:`wv${i}`},"    ")}`).join(`
`);return`    let aquad = t * ${r}u + aq;
${o}
    let wquad = t * ${r}u + wq4;
${a}`},BT=e=>{let t=st(e),n=Array.from({length:Qt(e)},(r,o)=>`    var wv${o} = 0u;
    if (wcol${o} < dims.n) {
      wv${o} = i4lanes(wrow_base${o} + welem);
    }
    sb[sb_at${Ns(o*t)}] = wv${o};`).join(`
`);return`    // i4 has 8 elements per word, so the pack index is in flat elements (k % g == 0 \u2227
    // g % tileK == 0 leaves no K remainder)
    let welem = t * ${e.tileK}u + wp * ${N}u;
${n}`},CT=(e,t)=>{let{regM:n,regN:r}=e,o=r/N,a=Array.from({length:n},(d,c)=>c===0?`  let orow0 = wid.y * ${pe(e)}u + lid.y * ${n}u;`:`  let orow${c} = orow0 + ${c}u;`).join(`
`);if(t){let d=Array.from({length:o},(l,u)=>u===0?`  let ocq0 = wid.x * ${de(e)/N}u + lid.x * ${o}u;`:`  let ocq${u} = ocq0 + ${u}u;`).join(`
`),c=Array.from({length:o},(l,u)=>{let p=Array.from({length:n},(f,m)=>`    if (orow${m} < dims.m) {
      out[orow${m} * n4 + ocq${u}] = fma(vec4<f32>(acc${m}_${u}), xscale[orow${m}] * ws, biasv);
    }`).join(`
`);return`  if (ocq${u} < n4) {
    // n % ${N} == 0 and ocq${u} < n4, so oc + ${N-1} < n (bias is always f32 \u2014 ADR 0006)
    let oc = ocq${u} * ${N}u;
    let ws = vec4<f32>(wscale[oc], wscale[oc + 1u], wscale[oc + 2u], wscale[oc + 3u]);
    let biasv = vec4<f32>(bias[oc], bias[oc + 1u], bias[oc + 2u], bias[oc + 3u]);
    // MUST: fold xs\xB7wscale into one f32 first; the multiply-add is fma (single rounding)
${p}
  }`}).join(`
`);return`  let n4 = dims.n / ${N}u;
${d}
${a}
${c}`}let s=["x","y","z","w"],i=Array.from({length:n},(d,c)=>{let l=Array.from({length:r},(u,p)=>{let f=Ns(p),m=`acc${c}_${Math.floor(p/N)}.${s[p%N]}`;return`    if (ocol${f} < dims.n) {
      out[obase + ocol${f}] = fma(f32(${m}), xs * wscale[ocol${f}], bias[ocol${f}]);
    }`}).join(`
`);return`  if (orow${c} < dims.m) {
    let obase = orow${c} * dims.n;
    // MUST: fold xs\xB7wscale into one f32 first; the multiply-add is fma (single rounding)
    let xs = xscale[orow${c}];
${l}
  }`}).join(`
`);return`  let ocol = wid.x * ${de(e)}u + lid.x * ${r}u;
${a}
${i}`},E1=e=>e===0?"ocol":`ocol + ${e}u`,TT=(e,t)=>{let{regM:n,regN:r}=e,o=Array.from({length:n},(i,d)=>d===0?`  let orow0 = wid.y * ${pe(e)}u + lid.y * ${n}u;`:`  let orow${d} = orow0 + ${d}u;`).join(`
`),a=Array.from({length:r},(i,d)=>`  let wsb${d} = min(${E1(d)}, dims.n - 1u) * groups;`).join(`
`),s=Array.from({length:n},(i,d)=>Array.from({length:r/N},(c,l)=>`  var accf${d}_${l} = vec4<f32>(0.0);`).join(`
`)).join(`
`);return`  // Output assignment is **outside the loop** (the flush at a group boundary looks up
  // per-column scales)
  let ocol = wid.x * ${de(e)}u + lid.x * ${r}u;
${o}
  // group scales are a flat [n, k/g]. Invalid columns are clamped to the last valid column, so
  // nothing out of range is read. The row start is loop-invariant and hoisted (output of invalid
  // columns is discarded by the store guard)
  let groups = dims.k >> ${t}u;
${a}
  // f32 accumulator (written only at group boundaries \u2014 k/g roundings)
${s}`},IT=e=>{let{regM:t,regN:n}=e,r=n/N;return`    // Flush to f32 exactly at the group boundary (MUST: single rounding of fma; xs is not
    // applied until the end)
${Array.from({length:r},(a,s)=>{let i=Array.from({length:N},(c,l)=>`wscale[wsb${s*N+l} + gi]`).join(", "),d=Array.from({length:t},(c,l)=>`    accf${l}_${s} = fma(vec4<f32>(acc${l}_${s}), ws${s}, accf${l}_${s});`).join(`
`);return`    let ws${s} = vec4<f32>(${i});
${d}`}).join(`
`)}`},NT=(e,t)=>{let n=t/e.tileK;return`  // The loop condition is uniform (dims is a uniform buffer) \u2014 needed for the inner
  // workgroupBarrier to meet WGSL's uniformity requirement
  for (var gi = 0u; gi < groups; gi = gi + 1u) {
    // The i32 accumulator is reset per group (|acci| \u2264 g\xB7127\xB78 \u2014 limit: LINEAR_W4A8_MAX_GROUP)
${Array.from({length:e.regM},(o,a)=>Array.from({length:e.regN/N},(s,i)=>`    var acc${a}_${i} = vec4<i32>(0);`).join(`
`)).join(`
`)}
    // 1 group = exactly ${n} K tiles (the g % tileK == 0 check). t is the running number
    let gbase = gi * ${n}u;
    for (var gt = 0u; gt < ${n}u; gt = gt + 1u) {
      let t = gbase + gt;
${P1(e)}
${BT(e)}
      workgroupBarrier();
${Po(e)}
      workgroupBarrier();
    }
${IT(e)}
  }`},GT=(e,t)=>{let{regM:n,regN:r}=e,o=r/N;if(t){let i=Array.from({length:o},(c,l)=>l===0?`  let ocq0 = ocol / ${N}u;`:`  let ocq${l} = ocq0 + ${l}u;`).join(`
`),d=Array.from({length:o},(c,l)=>{let u=Array.from({length:n},(p,f)=>`    if (orow${f} < dims.m) {
      out[orow${f} * n4 + ocq${l}] = fma(accf${f}_${l}, vec4<f32>(xscale[orow${f}]), biasv);
    }`).join(`
`);return`  if (ocq${l} < n4) {
    // n % ${N} == 0 and ocq${l} < n4, so oc + ${N-1} < n (bias is always f32 \u2014 ADR 0006)
    let oc = ocq${l} * ${N}u;
    let biasv = vec4<f32>(bias[oc], bias[oc + 1u], bias[oc + 2u], bias[oc + 3u]);
    // MUST: xs goes to the final fma (single rounding) \u2014 wscale was folded at the group boundaries
${u}
  }`}).join(`
`);return`  let n4 = dims.n / ${N}u;
${i}
${d}`}let a=["x","y","z","w"];return Array.from({length:n},(i,d)=>{let c=Array.from({length:r},(l,u)=>{let p=E1(u),f=`accf${d}_${Math.floor(u/N)}.${a[u%N]}`;return`    if (${p} < dims.n) {
      out[obase + ${p}] = fma(${f}, xs, bias[${p}]);
    }`}).join(`
`);return`  if (orow${d} < dims.m) {
    let obase = orow${d} * dims.n;
    // MUST: xs goes to the final fma (single rounding) \u2014 wscale was folded at the group boundaries
    let xs = xscale[orow${d}];
${c}
  }`}).join(`
`)},O1=(e,t,n=Ft("linear"),r="i8",o,a=!1)=>{if(yr(n,"linear i8a8"),r!=="i8"&&r!=="i4")throw new $(`linear i8a8: weight storage must be i8 / i4 (${r})`);if(a&&(n.skeleton!=="vec4"||r!=="i8"))throw new $("linear i8a8: the vec4 fill needs a geometry with the vec4 skeleton and i8 weights");let s=vt("linear i8a8",r,o);s!==void 0&&o!==void 0&&P$(n,o,"linear w4a8");let i=ge(n);return`// karume linear (x[m,k] \xB7 w\u1D40[k,n] + bias[n], integer dot product of per-token i8 activations \xD7 ${s===void 0?"i8":`i4 group ${o}`} weights${t?"":" (emulated)"}, ${$a(n)}${e?" + vec4":""})
struct Dims {
  m: u32,
  n: u32,
  k: u32,
}
@group(0) @binding(0) var<uniform> dims: Dims;
@group(0) @binding(1) var<storage, read> xq: array<${a?"vec4<u32>":"u32"}>;
@group(0) @binding(2) var<storage, read> w: array<${a?"vec4<u32>":"u32"}>;
@group(0) @binding(3) var<storage, read> bias: array<f32>;
@group(0) @binding(4) var<storage, read_write> out: array<${e?"vec4<f32>":"f32"}>;
@group(0) @binding(${xt}) var<storage, read> wscale: array<f32>;
@group(0) @binding(${Wd}) var<storage, read> xscale: array<f32>;

${jo(t)}
${s===void 0?"":f$("w")}
// Shared tiles are laid out **[pack][row] / [pack][column]** (rearranged from the prototype's
// [row][pack] \u2014 the inner reads get word stride ${N} and bank conflicts drop from 8-way to
// 2-way)
var<workgroup> sa: array<u32, ${i*pe(n)}>;
var<workgroup> sb: array<u32, ${i*de(n)}>;

@compute @workgroup_size(${n.wgX}, ${n.wgY})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>,
) {
  let tid = lid.y * ${n.wgX}u + lid.x;
  // Eligibility requires k % 4 == 0, so a row always starts on a word boundary (the i8 payload
  // packs 4 per flat index)
  let k4 = dims.k / ${N}u;
${a?ET(n):`${_T(n)}
${AT(n,s===void 0?"k4":"dims.k")}`}
${s===void 0||o===void 0?`  // The loop condition is uniform (dims is a uniform buffer) \u2014 needed for the inner
  // workgroupBarrier to meet WGSL's uniformity requirement
  let tiles = (k4 + ${i-1}u) / ${i}u;
${ka(n)}
  for (var t = 0u; t < tiles; t = t + 1u) {
${a?OT(n):PT(n)}
    workgroupBarrier();
${Po(n)}
    workgroupBarrier();
  }
${CT(n,e)}`:`${TT(n,s)}
${NT(n,o)}
${GT(n,e)}`}
}
`},B1=(e,t,n,r)=>{if(!Number.isSafeInteger(n)||n<0||n%4!==0)throw new $(`linear i8a8 params: k must be a non-negative integer multiple of 4 (${n})`);if(r===void 0){if(n>gt)throw new $(`linear i8a8 params: k=${n} exceeds the i32 reduction guard ${gt}`);return Ce("linear",e,t,n)}if(n%r!==0)throw new $(`linear w4a8 params: k=${n} is not divisible by group_size ${r}`);if(r>Fd)throw new $(`linear w4a8 params: group_size ${r} exceeds the i32 reduction guard ${Fd}`);let o=Ce("linear",e,t,n);return E("linear w4a8 params",{"n * k":t*n}),o};var Ma=256,MT=e=>ad.some(t=>t===e),LT=e=>sd.some(t=>t===e),jd=(e,t,n)=>{let r=Eu(Na(e))[t];if(r===void 0||!r.includes(n))throw new $(`elementwise codegen: op '${e}' slot ${t} cannot run dtype '${n}'`)},Ph=(e,t)=>Is(Na(e),0,t,"elementwise codegen"),Oh=e=>{if(!Number.isSafeInteger(e.rank)||e.rank<1)throw new $(`elementwise codegen: rank must be an integer >= 1 (${e.rank})`);let{op:t,rank:n,dtype:r}=e;if(t===In)return jd(t,0,r),jd(t,0,e.to),{kind:"cast",op:t,rank:n,arity:1,from:r,to:e.to,slots:[r],scalars:0};if(t===mt)return jd(t,1,r),{kind:"where",op:t,rank:n,arity:3,from:r,to:Ph(t,"bool"),slots:["bool",r,r],scalars:0};if(MT(t))return jd(t,0,r),{kind:"unary",op:t,rank:n,arity:1,from:r,to:Ph(t,r),slots:[r],scalars:_u(t)};if(LT(t))return jd(t,0,r),{kind:"binary",op:t,rank:n,arity:2,from:r,to:Ph(t,r),slots:[r,r],scalars:_u(t)};throw new $(`elementwise codegen: op '${t}' is not in the elementwise vocabulary`)},Eh={f32:"f32",i32:"i32",bool:"u32"},DT={f32:"0.0",i32:"0",bool:"0u"},FT=`fn erf_approx(x: f32) -> f32 {
  let s = sign(x);
  let a = abs(x);
  let t = 1.0 / (1.0 + 0.3275911 * a);
  var p = 1.061405429;
  p = -1.453152027 + p * t;
  p = 1.421413741 + p * t;
  p = -0.284496736 + p * t;
  p = 0.254829592 + p * t;
  return s * (1.0 - p * t * exp(-a * a));
}`,WT=.25,C1=10,UT=()=>{let e=vo(1/C1);for(let t=C1-1;t>=1;t-=1)e=`${vo(1/t)} - x * (${e})`;return`x * (${e})`},jT=`fn log1p_series(x: f32) -> f32 {
  // The coefficients are 1/k (Horner form). Outside the switch point, log(1+x) is used as is.
  let series = ${UT()};
  return select(log(1.0 + x), series, abs(x) < ${vo(WT)});
}`,I1={neg:e=>`-${e}`,abs:e=>`abs(${e})`,exp:e=>`exp(${e})`,log:e=>`log(${e})`,log1p:e=>`log1p_series(${e})`,sqrt:e=>`sqrt(${e})`,sin:e=>`sin(${e})`,tanh:e=>`tanh_stable(${e})`,sigmoid:e=>`sigmoid_stable(${e})`,relu:e=>ji(e,`max(${e}, 0.0)`),gelu:e=>`0.5 * ${e} * (1.0 + erf_approx(${e} * 0.7071067811865476))`,gelu_tanh:e=>`0.5 * ${e} * (1.0 + tanh_stable(0.7978845608028654 * (${e} + 0.044715 * ${e} * ${e} * ${e})))`,bitwise_not:e=>`select(1u, 0u, ${e} != 0u)`,clamp:(e,t)=>ji(e,`select(select(${e}, ${t(0)}, ${e} < ${t(0)}), ${t(1)}, ${e} > ${t(1)})`),clamp_min:(e,t)=>ji(e,`select(${e}, ${t(0)}, ${e} < ${t(0)})`),leaky_relu:(e,t)=>`select(${t(0)} * ${e}, ${e}, ${e} >= 0.0)`,ge_scalar:(e,t)=>`select(0u, 1u, ${e} >= ${t(0)})`,le_scalar:(e,t)=>`select(0u, 1u, ${e} <= ${t(0)})`,gt_scalar:(e,t)=>`select(0u, 1u, ${e} > ${t(0)})`},N1={add:(e,t)=>`${e} + ${t}`,sub:(e,t)=>`${e} - ${t}`,mul:(e,t)=>`${e} * ${t}`,div:(e,t)=>`${e} / ${t}`,ge:(e,t)=>`select(0u, 1u, ${e} >= ${t})`,bitwise_and:(e,t)=>`select(0u, 1u, (${e} != 0u) && (${t} != 0u))`},zT=(e,t,n)=>n==="bool"?`select(0u, 1u, ${e} != ${DT[t]})`:`${Eh[n]}(${e})`,T1=[["erf_approx",FT],["is_nan_bits",Ie],["log1p_series",jT],["sigmoid_stable",ls],["tanh_stable",Yl]],G1=e=>{let t=new Set,n=e;for(;;){let r=T1.filter(([o])=>!t.has(o)&&n.includes(o));if(r.length===0)return T1.filter(([o])=>t.has(o)).map(([,o])=>o);for(let[o,a]of r)t.add(o),n=`${n}
${a}`}},zd=(e,t)=>{let n=I1[e](t,()=>{throw new $(`${e} takes no scalar operand`)});return{value:n,helpers:G1(n)}},Bh=(e,t,n)=>N1[e](t,n);var zu=e=>{let{op:t,rank:n,from:r,to:o}=Oh(e);return`ew:v3:${t}:${r}>${o}:r${n}:wg${Ma}`},qu=e=>{let t=Oh(e),{op:n,rank:r,arity:o,from:a,to:s,slots:i,scalars:d}=t,c=b=>1+r+b*r,l=b=>1+r+o*r+b,u=["@group(0) @binding(0) var<storage, read> params: array<u32>;"];for(let b=0;b<o;b+=1)u.push(`@group(0) @binding(${b+1}) var<storage, read> in${b}: array<${Eh[i[b]]}>;`);u.push(`@group(0) @binding(${o+1}) var<storage, read_write> out: array<${Eh[s]}>;`);let p=["    var rem = i;"];for(let b=r-1;b>=1;b-=1)p.push(`    let c${b} = rem % params[${1+b}u]; rem = rem / params[${1+b}u];`);p.push("    let c0 = rem;");let f=[];for(let b=0;b<o;b+=1){let k=Array.from({length:r},(x,v)=>`c${v} * params[${c(b)+v}u]`);f.push(`    let v${b} = in${b}[${k.join(" + ")}];`)}let m=Array.from({length:d},(b,k)=>`  let s${k} = bitcast<f32>(params[${l(k)}u]);`),g=b=>`s${b}`,y=t.kind==="cast"?zT("v0",a,s):t.kind==="unary"?I1[t.op]("v0",g):t.kind==="binary"?N1[t.op]("v0","v1"):"select(v2, v1, v0 != 0u)",h=G1(y);return[`// karume elementwise ${n} (rank ${r}, generated)`,...u,"",...h.flatMap(b=>[b,""]),`@compute @workgroup_size(${Ma})`,"fn main(","  @builtin(global_invocation_id) gid: vec3<u32>,","  @builtin(num_workgroups) nwg: vec3<u32>,",") {","  let n = params[0u];",...m,`  let stride = nwg.x * ${Ma}u;`,"  var i = gid.x;","  while (i < n) {",...p,...f,`    out[i] = ${y};`,"    i = i + stride;","  }","}",""].join(`
`)},qT=(e,t)=>{if(e.length>t)throw new $(`elementwise params: input rank ${e.length} exceeds output rank ${t}`);return[...Array(t-e.length).fill(1),...e]},Ku=(e,t,n,r=[])=>{let{rank:o,arity:a,scalars:s}=Oh(e);if(t.length!==o)throw new $(`elementwise params: output rank ${t.length} does not match the rank ${o} at generation time`);if(n.length!==a)throw new $(`elementwise params: ${n.length} inputs do not match op '${e.op}' arity ${a}`);if(r.length!==s)throw new $(`elementwise params: ${r.length} scalars do not match op '${e.op}' scalar count ${s}`);let i=t.reduce((l,u)=>l*u,1);E("elementwise params",{...Object.fromEntries(t.map((l,u)=>[`out_dims[${u}]`,l])),n:i});let d=new Uint32Array(1+o+n.length*o+r.length);d[0]=i;for(let l=0;l<o;l+=1)d[1+l]=t[l];n.forEach((l,u)=>{let p=qT(l,o);for(let g=0;g<o;g+=1)if(p[g]!==1&&p[g]!==t[g])throw new $(`elementwise params: input ${u} axis ${g} length ${p[g]} matches neither output ${t[g]} nor 1`);let f=1,m=new Array(o).fill(0);for(let g=o-1;g>=0;g-=1)m[g]=p[g]===1?0:f,f*=p[g];E("elementwise params",Object.fromEntries(m.map((g,y)=>[`in${u}_strides[${y}]`,g])));for(let g=0;g<o;g+=1)d[1+o+u*o+g]=m[g]});let c=new Float32Array(d.buffer);return r.forEach((l,u)=>{if(!Number.isFinite(Math.fround(l)))throw new $(`elementwise params: scalar attr is not finite as f32 (${l})`);c[1+o+n.length*o+u]=l}),d};var He=256,Ih=127,KT=11754943508222875e-54,VT=1/Ih,Vu=`select(max(amax * ${VT}, ${KT}), amax, is_nan_bits(amax))`,Ms=e=>`clamp(round(${e}), vec4<f32>(-${Ih}.0), vec4<f32>(${Ih}.0))`,La=`quantize_rows:v1:f32>i8:pertoken:wg${He}`,HT=`// karume quantize_rows (per-row per-token symmetric i8: s = max(amax/127, tiny), q = clamp(round(x/s), \xB1127))
struct Params {
  rows: u32,
  dim: u32,
}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> x: array<f32>;
@group(0) @binding(2) var<storage, read_write> xq: array<u32>;
@group(0) @binding(3) var<storage, read_write> xs: array<f32>;

${Ie}

${Tt}

var<workgroup> scratch: array<f32, ${He}>;

@compute @workgroup_size(${He})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid3: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let lid = lid3.x;
  let dim = params.dim;
  // The caller guarantees dim % 4 == 0 (the i8 payload packs 4 per flat index)
  let quads = dim / 4u;
  var row = wid.x;
  while (row < params.rows) {
    let base = row * dim;

    // \u2460 Absolute maximum of the row (NaN propagates by a bit-pattern check \u2014 plain max swallows it)
    var acc = 0.0;
    var i = lid;
    while (i < dim) {
      acc = nan_max(acc, abs(x[base + i]));
      i = i + ${He}u;
    }
    scratch[lid] = acc;
    workgroupBarrier();
    var stride = ${He/2}u;
    while (stride > 0u) {
      if (lid < stride) {
        scratch[lid] = nan_max(scratch[lid], scratch[lid + stride]);
      }
      workgroupBarrier();
      stride = stride / 2u;
    }
    let amax = scratch[0u];
    // An all-zero row is exact: s = tiny \u2192 q = 0 \u2192 0\xB7tiny = 0. max swallows NaN, so the outer
    // select passes it.
    // MUST: **multiplication by 1/127**, not division by 127 (only multiplication is correctly
    // rounded \u2014 the MUST above)
    let s = ${Vu};
    if (lid == 0u) {
      xs[row] = s;
    }

    // \u2461 Quantize each 4 consecutive elements (quad) and pack them into one word
    let qbase = row * quads;
    var q = lid;
    while (q < quads) {
      let e = base + q * 4u;
      let v = vec4<f32>(x[e], x[e + 1u], x[e + 2u], x[e + 3u]) / s;
      let r = ${Ms("v")};
      xq[qbase + q] = pack4xI8(vec4<i32>(r));
      q = q + ${He}u;
    }

    // Make sure scratch[0] has been read before the next row overwrites scratch[lid]
    workgroupBarrier();
    row = row + nwg.x;
  }
}
`,zo=(e,t)=>{if(E("quantize_rows params",{rows:e,dim:t}),Re("quantize_rows params",{dim:t},He),t<1)throw new $(`quantize_rows params: dim must be a positive integer (${t})`);if(t%4!==0)throw new $(`quantize_rows params: dim must be a multiple of 4 (${t})`);let n=new Uint32Array(4);return n[0]=e,n[1]=t,n},Da=e=>{if(!Number.isSafeInteger(e)||e<1||e%4!==0)throw new $(`quantize_rows geometry: dim must be a positive integer multiple of 4 (${e})`);let t=e/4,n=1;for(;n<t&&n<He;)n*=2;return{lanesPerRow:n,rowsPerGroup:He/n}},Kd=e=>e.rowsPerGroup===1?La:`${La}:r${e.rowsPerGroup}w${e.lanesPerRow}`,Vd=e=>e.rowsPerGroup===1?HT:Hu(e),Ch={rows:{header:"",params:"",base:"    let base = row * dim;"},bshd:{header:", rows read from a token-major [B, S, H, D] input",params:`
  seq: u32,
  heads: u32,`,base:`    // Output row (b\xB7H + h)\xB7S + s reads token s, head h of batch b
    let bh = row / params.seq;
    let base = ((bh / params.heads * params.seq + row % params.seq) * params.heads + bh % params.heads) * dim;`}},YT=`  // The caller guarantees dim % 4 == 0 (the i8 payload packs 4 per flat index)
  let quads = dim / 4u;`,QT=`        let e = base + q * 4u;
        let v = vec4<f32>(x[e], x[e + 1u], x[e + 2u], x[e + 3u]) / s;
        let r = ${Ms("v")};`,M1={base:"      let qbase = row * quads;",at:"qbase + q"},Th={header:", rows of any length (the last word zero-padded)",quads:`  // Rows of any length: ceil(dim / 4) words per row, the bytes from element dim on are 0
  let quads = (dim + 3u) / 4u;`,word:`        let e = base + q * 4u;
        // In the last word the elements from dim on are padding: clamped reads, bytes forced to 0
        let last = base + dim - 1u;
        let inside = vec4<u32>(0u, 1u, 2u, 3u) + q * 4u < vec4<u32>(dim);
        let v = vec4<f32>(x[e], x[min(e + 1u, last)], x[min(e + 2u, last)], x[min(e + 3u, last)]) / s;
        let r = select(vec4<f32>(0.0), ${Ms("v")}, inside);`},qd={header:", rows cut into 64-element tiles (word q = the elements 64\xB7(q/16) + q%16 + 16\xB7i), four rows interleaved",quads:`  // 16 words per 64-element tile; the bytes from element dim on are 0
  let quads = ((dim + 63u) / 64u) * 16u;`,word:`        // Word q = the elements 64\xB7(q/16) + q%16 + 16\xB7i; from dim on: clamped reads, bytes forced to 0
        let last = base + dim - 1u;
        let e = (q / 16u) * 64u + q % 16u;
        let keys = vec4<u32>(e, e + 16u, e + 32u, e + 48u);
        let inside = keys < vec4<u32>(dim);
        let v = vec4<f32>(x[min(base + keys.x, last)], x[min(base + keys.y, last)], x[min(base + keys.z, last)], x[min(base + keys.w, last)]) / s;
        let r = select(vec4<f32>(0.0), ${Ms("v")}, inside);`,base:"      let qbase = (row / 4u) * quads * 4u + row % 4u;",at:"qbase + q * 4u"},Hu=({lanesPerRow:e,rowsPerGroup:t},n="rows",r="quads")=>`// karume quantize_rows (per-row per-token symmetric i8: s = max(amax/127, tiny), q = clamp(round(x/s), \xB1127)) \u2014 ${t} rows \xD7 ${e} lanes / workgroup${Ch[n].header}${r==="padded"?Th.header:r==="tiled"?qd.header:""}
struct Params {
  rows: u32,
  dim: u32,${Ch[n].params}
}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> x: array<f32>;
@group(0) @binding(2) var<storage, read_write> xq: array<u32>;
@group(0) @binding(3) var<storage, read_write> xs: array<f32>;

${Ie}

${Tt}

var<workgroup> scratch: array<f32, ${He}>;

@compute @workgroup_size(${He})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid3: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let lid = lid3.x;
  let dim = params.dim;
${r==="padded"?Th.quads:r==="tiled"?qd.quads:YT}
  // Lane groups: width ${e} \xD7 ${t} groups. lane = position in a group, slot = group
  let lane = lid % ${e}u;
  let slot = lid / ${e}u;
  var rowBase = wid.x * ${t}u;
  while (rowBase < params.rows) {
    let row = rowBase + slot;
    // A group without a row at the tail does not read or write and only joins the barriers (the
    // row loop is workgroup-uniform)
    let has_row = row < params.rows;
${Ch[n].base}

    // \u2460 Absolute maximum of the row (NaN propagates by a bit-pattern check \u2014 plain max swallows it)
    var acc = 0.0;
    if (has_row) {
      var i = lane;
      while (i < dim) {
        acc = nan_max(acc, abs(x[base + i]));
        i = i + ${e}u;
      }
    }
    scratch[lid] = acc;
    workgroupBarrier();
    var stride = ${Math.floor(e/2)}u;
    while (stride > 0u) {
      if (lane < stride) {
        scratch[lid] = nan_max(scratch[lid], scratch[lid + stride]);
      }
      workgroupBarrier();
      stride = stride / 2u;
    }
    let amax = scratch[slot * ${e}u];
    // An all-zero row is exact: s = tiny \u2192 q = 0 \u2192 0\xB7tiny = 0. max swallows NaN, so the outer
    // select passes it.
    // MUST: **multiplication by 1/127**, not division by 127 (only multiplication is correctly
    // rounded \u2014 the MUST above)
    let s = ${Vu};
    if (has_row && lane == 0u) {
      xs[row] = s;
    }

    // \u2461 Quantize each 4 consecutive elements (quad) and pack them into one word
    if (has_row) {
${(r==="tiled"?qd:M1).base}
      var q = lane;
      while (q < quads) {
${r==="padded"?Th.word:r==="tiled"?qd.word:QT}
        xq[${(r==="tiled"?qd:M1).at}] = pack4xI8(vec4<i32>(r));
        q = q + ${e}u;
      }
    }

    // Make sure scratch has been read before the next row overwrites scratch[lid]
    workgroupBarrier();
    rowBase = rowBase + nwg.x * ${t}u;
  }
}
`,L1=16*4*He,Gh=e=>Number.isSafeInteger(e)&&e>=4&&e%4===0&&e<=L1,D1=e=>{if(!Gh(e))throw new $(`quantize_rows prologue: dim must be a multiple of 4 in 4..${L1} (${e})`);return Math.ceil(e/4/He)},F1=(e,t)=>`${La}:${e}:reg${D1(t)}`,W1=(e,t)=>{let n=D1(t),r=He,o=d=>`vec4<f32>(${["x","y","z","w"].map(c=>zd(e,`x${d}.${c}`).value).join(", ")})`,a=[...zd(e,"v").helpers];for(let d of[Ie,Tt])a.includes(d)||a.push(d);let s=Array.from({length:n},(d,c)=>`    let q${c} = lid + ${c*r}u;
    var y${c} = vec4<f32>(0.0);
    if (q${c} < quads) {
      let x${c} = x[base + q${c}];
      y${c} = ${o(c)};
      acc = nan_max(acc, nan_max(nan_max(abs(y${c}.x), abs(y${c}.y)), nan_max(abs(y${c}.z), abs(y${c}.w))));
    }`).join(`
`),i=Array.from({length:n},(d,c)=>`    if (q${c} < quads) {
      let r${c} = ${Ms(`y${c} / s`)};
      xq[qbase + q${c}] = pack4xI8(vec4<i32>(r${c}));
    }`).join(`
`);return`// karume quantize_rows with a ${e} prologue (per-row per-token symmetric i8 of y = ${e}(x); y is never stored) \u2014 the row in registers, ${n} vec4 per lane
struct Params {
  rows: u32,
  dim: u32,
}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> x: array<vec4<f32>>;
@group(0) @binding(2) var<storage, read_write> xq: array<u32>;
@group(0) @binding(3) var<storage, read_write> xs: array<f32>;

${a.join(`

`)}

var<workgroup> scratch: array<f32, ${r}>;

@compute @workgroup_size(${r})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid3: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let lid = lid3.x;
  // The caller guarantees dim % 4 == 0 and dim <= ${r*4*n} (quantizeRowsPrologueEligible)
  let quads = params.dim / 4u;
  var row = wid.x;
  while (row < params.rows) {
    let base = row * quads;

    // \u2460 y = ${e}(x) once per element, kept in registers, and the absolute maximum of y (NaN
    // propagates by a bit-pattern check \u2014 plain max swallows it)
    var acc = 0.0;
${s}
    scratch[lid] = acc;
    workgroupBarrier();
    var stride = ${r/2}u;
    while (stride > 0u) {
      if (lid < stride) {
        scratch[lid] = nan_max(scratch[lid], scratch[lid + stride]);
      }
      workgroupBarrier();
      stride = stride / 2u;
    }
    let amax = scratch[0u];
    // MUST: **multiplication by 1/127** (the MUST above), and NaN passes through the outer select
    let s = ${Vu};
    if (lid == 0u) {
      xs[row] = s;
    }

    // \u2461 Quantize the kept quads (the plain form's pass \u2461 on y)
    let qbase = row * quads;
${i}

    // Make sure scratch[0] has been read before the next row overwrites scratch[lid]
    workgroupBarrier();
    row = row + nwg.x;
  }
}
`},U1=e=>`${La}:r${e.rowsPerGroup}w${e.lanesPerRow}:bshd`,j1=e=>Hu(e,"bshd"),z1=(e,t,n,r)=>{let o=zo(e,t);if(E("quantize_rows bshd params",{seq:n,heads:r}),n<1||r<1||e%(n*r)!==0)throw new $(`quantize_rows bshd params: rows (${e}) must be a positive multiple of seq\xB7heads (${n}\xB7${r})`);return o[2]=n,o[3]=r,o},q1=(e,t)=>{if(!Number.isSafeInteger(t)||t<1||t%4===0)throw new $(`${e}: dim must be a positive integer that is not a multiple of 4 (${t}) \u2014 a multiple of 4 takes the plain form`)},K1=e=>(q1("quantize_rows padded geometry",e),Da(Math.ceil(e/4)*4)),V1=e=>`${La}:r${e.rowsPerGroup}w${e.lanesPerRow}:pad`,H1=e=>Hu(e,"rows","padded"),Y1=(e,t)=>{E("quantize_rows padded params",{rows:e,dim:t}),Re("quantize_rows padded params",{dim:t},He),q1("quantize_rows padded params",t);let n=new Uint32Array(4);return n[0]=e,n[1]=t,n},Nh=64,XT=e=>Math.ceil(e/Nh)*(Nh/4),Q1=e=>{if(!Number.isSafeInteger(e)||e<1)throw new $(`quantize_rows tiled geometry: dim must be a positive integer (${e})`);return Da(XT(e)*4)},X1=e=>`${La}:r${e.rowsPerGroup}w${e.lanesPerRow}:tile${Nh}`,Z1=e=>Hu(e,"rows","tiled"),J1=(e,t)=>{if(E("quantize_rows tiled params",{rows:e,dim:t}),Re("quantize_rows tiled params",{dim:t},He),!Number.isSafeInteger(t)||t<1||e%4!==0)throw new $(`quantize_rows tiled params: dim must be a positive integer and rows a multiple of 4 (rows ${e}, dim ${t})`);let n=new Uint32Array(4);return n[0]=e,n[1]=t,n},Mh=e=>{let{pixels:t}=e;if(!Number.isInteger(Math.log2(t))||t<4||t>64)throw new $(`quantize_rows channel-major: pixels per workgroup ${t} is not a power of 2 in [4, 64]`);let n=He/t;return{pixels:t,lanes:n,blockWords:Math.max(16,n)}},e0=e=>{let{pixels:t,lanes:n,blockWords:r}=Mh(e);return`${La}:cm:p${t}l${n}b${r}`},t0=e=>{let{pixels:t,lanes:n,blockWords:r}=Mh(e),o=t*r;return`// karume quantize_rows channel-major (x[C][P] \u2192 xq[P][C/4], xs[P]; ${t} pixels \xD7 ${n} lanes, ${r}-word blocks)
struct Params {
  rows: u32,
  dim: u32,
}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> x: array<f32>;
@group(0) @binding(2) var<storage, read_write> xq: array<u32>;
@group(0) @binding(3) var<storage, read_write> xs: array<f32>;

${Ie}

${Tt}

var<workgroup> partial: array<f32, ${He}>;
var<workgroup> staged: array<u32, ${o}>;

@compute @workgroup_size(${He})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid3: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let lid = lid3.x;
  let px = lid % ${t}u;
  let lane = lid / ${t}u;
  let pixelCount = params.rows;
  let dim = params.dim;
  // The caller guarantees dim % 4 == 0 (the i8 payload packs 4 per word)
  let quads = dim / 4u;
  var block = wid.x * ${t}u;
  while (block < pixelCount) {
    let p = block + px;
    let inside = p < pixelCount;

    // \u2460 Absolute maximum of the pixel over its channels (NaN propagates by a bit-pattern check)
    var acc = 0.0;
    if (inside) {
      var c = lane;
      while (c < dim) {
        acc = nan_max(acc, abs(x[c * pixelCount + p]));
        c = c + ${n}u;
      }
    }
    partial[lid] = acc;
    workgroupBarrier();
    var amax = partial[px];
    for (var l = 1u; l < ${n}u; l = l + 1u) {
      amax = nan_max(amax, partial[l * ${t}u + px]);
    }
    // MUST: the same scale text as the row form (multiplication by 1/127, the tiny floor, NaN kept)
    let s = ${Vu};
    if (inside && lane == 0u) {
      xs[p] = s;
    }

    // \u2461 Quantise ${r} words per pixel at a time into the stage, then write each pixel's words
    // contiguously
    var w0 = 0u;
    while (w0 < quads) {
      var j = lane;
      while (j < ${r}u) {
        let q = w0 + j;
        if (inside && q < quads) {
          let c = q * 4u;
          let v = vec4<f32>(
            x[c * pixelCount + p],
            x[(c + 1u) * pixelCount + p],
            x[(c + 2u) * pixelCount + p],
            x[(c + 3u) * pixelCount + p],
          ) / s;
          let r = ${Ms("v")};
          staged[px * ${r}u + j] = pack4xI8(vec4<i32>(r));
        }
        j = j + ${n}u;
      }
      workgroupBarrier();
      var t = lid;
      while (t < ${o}u) {
        let wp = block + t / ${r}u;
        let wq = w0 + t % ${r}u;
        if (wp < pixelCount && wq < quads) {
          xq[wp * quads + wq] = staged[t];
        }
        t = t + ${He}u;
      }
      // The stage and the partials are rewritten by the next block
      workgroupBarrier();
      w0 = w0 + ${r}u;
    }
    block = block + nwg.x * ${t}u;
  }
}
`},n0=(e,t,n)=>X(e,Mh(t).pixels,n);var Hd=(e,t,n)=>e==="a8"&&(t==="i8"||t==="i4")&&n>0&&n%4===0,Yu=(e,t,n,r)=>{if(e!==!0||t.node.op!==At||n===void 0)return;let[o,a]=t.inputShapes,[s,i]=a;return g1(n,r,L(o.slice(0,-1)),s,i)},Qu=(e,t,n)=>{if(e!==!0||t.node.op!==At||n===void 0)return;let[r,o]=t.inputShapes,[a,s]=o;return b1(n,L(r.slice(0,-1)),a,s)};var ZT=2147483647,Lh=(e,t)=>{for(let[n,r]of Object.entries(t))if(r>ZT)throw new $(`${e}: ${n} ${r} exceeds the i32 maximum 2^31 \u2212 1 (GPU coordinate arithmetic is i32 \u2014 a wrapped coordinate returns a wrong value without an exception)`)},Xr=(e,t,n,r)=>{Lh(e,{[`input length of axis ${t} + 2\xB7padding`]:n+2*r})},xr=(e,t)=>{E(e,{"input element count":t.input,"output element count":t.output,"weight element count":t.weight})};var Dh=xt,r0=(e,t,n)=>e%4===0&&t%4===0&&n===1,o0=(e,t,n=Bt)=>{let r=Ht(n);return`conv3d:v1:f32:igemm${Y(r)}x${Q(r)}${t?"v4":""}:wg${r.wgX}x${r.wgY}${Ve(e)}`},a0=(e,t,n=Bt)=>ft({op:"conv3d",v4:t,weight:e,mTile:n}),s0=(e,t,n,r)=>{let o=Ht(t);return[D(e.timeOut*e.heightOut*e.widthOut,Q(o),n,r),D(e.channelsOut,Y(o),n,r),1]},Xu=e=>{let t={channels_in:e.channelsIn,time_in:e.timeIn,height_in:e.heightIn,width_in:e.widthIn,height_out:e.heightOut,width_out:e.widthOut,kernel_t:e.kernelT,kernel_h:e.kernelH,kernel_w:e.kernelW,stride_t:e.strideT,stride_h:e.strideH,stride_w:e.strideW,padding_t:e.paddingT,padding_h:e.paddingH,padding_w:e.paddingW,dilation_t:e.dilationT,dilation_h:e.dilationH,dilation_w:e.dilationW};E("conv3d igemm params",{...t,channels_out:e.channelsOut,time_out:e.timeOut,groups:e.groups});let n=[["channels_in",e.channelsIn],["channels_out",e.channelsOut],["time_in",e.timeIn],["height_in",e.heightIn],["width_in",e.widthIn],["time_out",e.timeOut],["height_out",e.heightOut],["width_out",e.widthOut],["kernel_t",e.kernelT],["kernel_h",e.kernelH],["kernel_w",e.kernelW],["stride_t",e.strideT],["stride_h",e.strideH],["stride_w",e.strideW],["dilation_t",e.dilationT],["dilation_h",e.dilationH],["dilation_w",e.dilationW],["groups",e.groups]];for(let[s,i]of n)if(i<1)throw new $(`conv3d igemm params: ${s} must be a positive integer (${i})`);if(e.groups!==1)throw new $(`conv3d igemm params: groups must be 1 (${e.groups}) \u2014 there is no GPU execution path for groups > 1`);let r=e.timeOut*e.heightOut*e.widthOut,o=e.channelsIn*e.kernelT*e.kernelH*e.kernelW;E("conv3d igemm params",{n:r,k:o}),xr("conv3d igemm params",{input:e.channelsIn*e.timeIn*e.heightIn*e.widthIn,output:e.channelsOut*r,weight:e.channelsOut*o}),Xr("conv3d igemm params","t",e.timeIn,e.paddingT),Xr("conv3d igemm params","h",e.heightIn,e.paddingH),Xr("conv3d igemm params","w",e.widthIn,e.paddingW);let a=new Uint32Array(24);return a[0]=e.channelsOut,a[1]=r,a[2]=o,Object.values(t).forEach((s,i)=>{a[i+3]=s}),a};var Wh=Wd,Fh=gt,i0={pixels:16},Uh=(e,t)=>t===1&&e%N===0&&e<=Fh,d0=(e,t)=>t==="i8"&&Uh(e.channelsIn,e.groups),c0=(e,t,n,r)=>{let o=n*r;if(e.byteLength!==t*o)throw new $(`conv3d i8a8 weight reorder: ${e.byteLength} bytes for ${t} rows \xD7 ${n} channels \xD7 ${r} taps`);let a=new Uint8Array(e.byteLength);for(let s=0;s<t;s+=1){let i=s*o;for(let d=0;d<n;d+=1){let c=i+d*r;for(let l=0;l<r;l+=1)a[i+l*n+d]=e[c+l]}}return a},JT=e=>e%N===0,eI=(e,t,n)=>`conv3d:v1:i8a8:${wa(n,e)}:${t?"dp4a":"dp4aEmu"}`,Ls=e=>e===0?"":` + ${e}u`,tI=e=>{let t=pe(e),n=de(e),r=st(e),o=ge(e),{regM:a,regN:s}=e,i=Array.from({length:Yt(e)},(u,p)=>`  let arow${p} = ${p===0?`wid.y * ${t}u + ar`:`arow0 + ${p*r}u`};
  let abase${p} = arow${p} * taps * cin4;`).join(`
`),d=Array.from({length:Qt(e)},(u,p)=>`  let wcol${p} = ${p===0?`wid.x * ${n}u + wc`:`wcol0 + ${p*r}u`};`).join(`
`),c=Array.from({length:a},(u,p)=>p===0?`  let orow0 = wid.y * ${t}u + lid.y * ${a}u;`:`  let orow${p} = orow0 + ${p}u;`).join(`
`),l=Array.from({length:a},(u,p)=>Array.from({length:s/N},(f,m)=>`  var accf${p}_${m} = vec4<f32>(0.0);`).join(`
`)).join(`
`);return`  // W tile assignment (${t} output channels \xD7 ${o} packs over ${Tn(e)} threads in ${Yt(e)} rounds). abase is the word number of the row's first pack
  // (tap-major [Cout][taps][Cin], four channels per word)
  let ar = tid / ${o}u;
  let ap = tid % ${o}u;
  let sa_at = ap * ${t}u + ar;
${i}
  // x tile assignment (${n} output pixels \xD7 ${o} packs over ${Tn(e)} threads in ${Qt(e)} rounds)
  let wc = tid / ${o}u;
  let wp = tid % ${o}u;
  let sb_at = wp * ${n}u + wc;
${d}
  // Output assignment is **outside the loop** (the flush at every tap looks up per-column pixel
  // scales)
  let ocol = wid.x * ${n}u + lid.x * ${s}u;
${c}
  // f32 accumulator (written only at tap boundaries \u2014 Kt\xB7Kh\xB7Kw roundings)
${l}`},nI=e=>{let t=ge(e),n=st(e),r=Array.from({length:Yt(e)},(a,s)=>`      var av${s} = 0u;
      if (arow${s} < dims.m && apack < cin4) {
        av${s} = w[abase${s} + tap * cin4 + apack];
      }
      sa[sa_at${Ls(s*n)}] = av${s};`).join(`
`),o=Array.from({length:Qt(e)},(a,s)=>`      var bv${s} = 0u;
      if (bpix${s} >= 0 && wpack < cin4) {
        bv${s} = xq[u32(bpix${s}) * cin4 + wpack];
      }
      sb[sb_at${Ls(s*n)}] = bv${s};`).join(`
`);return`      // A side: one word of the row's pack at this tap (tap-major [Cout][taps][Cin])
      let apack = t * ${t}u + ap;
${r}
      // B side: one word of the input pixel's packed channels (0 out of range \u2014 the MUST of the
      // out-of-range tap)
      let wpack = t * ${t}u + wp;
${o}`},rI=e=>Array.from({length:Qt(e)},(t,n)=>`    var bpix${n} = -1;
    if (wcol${n} < dims.n) {
      bpix${n} = xpix(wcol${n}, kt, ky, kx);
    }`).join(`
`),oI=e=>{let{regM:t,regN:n}=e,r=n/N,o=Array.from({length:n},(s,i)=>`    var xs${i} = 0.0;
    if (ocol${Ls(i)} < dims.n) {
      let pix${i} = xpix(ocol${Ls(i)}, kt, ky, kx);
      if (pix${i} >= 0) {
        xs${i} = xscale[u32(pix${i})];
      }
    }`).join(`
`),a=Array.from({length:r},(s,i)=>{let d=Array.from({length:N},(l,u)=>`xs${i*N+u}`).join(", "),c=Array.from({length:t},(l,u)=>`    accf${u}_${i} = fma(vec4<f32>(acc${u}_${i}), xsv${i}, accf${u}_${i});`).join(`
`);return`    let xsv${i} = vec4<f32>(${d});
${c}`}).join(`
`);return`    // Flush to f32 exactly at the tap boundary with the input pixel's scale per column (MUST:
    // single rounding of fma; wscale is not applied until the end)
${o}
${a}`},aI=(e,t)=>{let{regM:n,regN:r}=e,o=r/N;if(t){let s=Array.from({length:o},(d,c)=>c===0?`  let ocq0 = ocol / ${N}u;`:`  let ocq${c} = ocq0 + ${c}u;`).join(`
`),i=Array.from({length:o},(d,c)=>{let l=Array.from({length:n},(u,p)=>`    if (orow${p} < dims.m) {
      out[orow${p} * n4 + ocq${c}] = fma(accf${p}_${c}, vec4<f32>(wscale[orow${p}]), vec4<f32>(bias[orow${p}]));
    }`).join(`
`);return`  if (ocq${c} < n4) {
    // n % ${N} == 0 and ocq${c} < n4, so the four pixels of the word are in range (bias is
    // always f32 \u2014 ADR 0006)
    // MUST: wscale goes to the final fma (single rounding) \u2014 xs was folded at the tap boundaries
${l}
  }`}).join(`
`);return`  let n4 = dims.n / ${N}u;
${s}
${i}`}let a=["x","y","z","w"];return Array.from({length:n},(s,i)=>{let d=Array.from({length:r},(c,l)=>{let u=`accf${i}_${Math.floor(l/N)}.${a[l%N]}`;return`    if (ocol${Ls(l)} < dims.n) {
      out[obase + ocol${Ls(l)}] = fma(${u}, ws, b);
    }`}).join(`
`);return`  if (orow${i} < dims.m) {
    let obase = orow${i} * dims.n;
    // MUST: wscale goes to the final fma (single rounding) \u2014 xs was folded at the tap boundaries
    let ws = wscale[orow${i}];
    let b = bias[orow${i}];
${d}
  }`}).join(`
`)},sI=(e,t,n)=>{yr(n,"conv3d i8a8");let r=ge(n);return`// karume conv3d (x[Cin,T,H,W] * W[Cout,Cin,Kt,Kh,Kw] + b[Cout], integer dot product of per-pixel i8 activations \xD7 i8 weights${t?"":" (emulated)"}, ${$a(n)}${e?" + vec4":""})
struct Dims {
  m: u32,
  n: u32,
  k: u32,
${Tg}}
@group(0) @binding(0) var<uniform> dims: Dims;
@group(0) @binding(1) var<storage, read> xq: array<u32>;
@group(0) @binding(2) var<storage, read> w: array<u32>; // tap-major [Cout][Kt\xB7Kh\xB7Kw][Cin], four channels per word
@group(0) @binding(3) var<storage, read> bias: array<f32>;
@group(0) @binding(4) var<storage, read_write> out: array<${e?"vec4<f32>":"f32"}>;
@group(0) @binding(${xt}) var<storage, read> wscale: array<f32>;
@group(0) @binding(${Wh}) var<storage, read> xscale: array<f32>;

${jo(t)}

// Input pixel of output pixel n under the tap offsets (the dilated tap minus the padding); \u22121 out of
// range. n = (ot\xB7Hout + oy)\xB7Wout + ox; the pixel is (it\xB7Hin + iy)\xB7Win + ix of the transposed
// [T\xB7H\xB7W][Cin] activation
fn xpix(n: u32, kt: i32, ky: i32, kx: i32) -> i32 {
  let plane = dims.height_out * dims.width_out;
  let pixel = n % plane;
  let it = i32((n / plane) * dims.stride_t) + kt;
  let iy = i32((pixel / dims.width_out) * dims.stride_h) + ky;
  let ix = i32((pixel % dims.width_out) * dims.stride_w) + kx;
  if (it < 0 || u32(it) >= dims.time_in || iy < 0 || u32(iy) >= dims.height_in ||
      ix < 0 || u32(ix) >= dims.width_in) {
    return -1;
  }
  return i32((u32(it) * dims.height_in + u32(iy)) * dims.width_in + u32(ix));
}

// Shared tiles are laid out [pack][row] / [pack][column] (the i8a8 family's layout)
var<workgroup> sa: array<u32, ${r*pe(n)}>;
var<workgroup> sb: array<u32, ${r*de(n)}>;

@compute @workgroup_size(${n.wgX}, ${n.wgY})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>,
) {
  let tid = lid.y * ${n.wgX}u + lid.x;
  // Eligibility requires Cin % 4 == 0, so a pixel's channels start on a word boundary
  let cin4 = dims.channels_in / ${N}u;
  let khw = dims.kernel_h * dims.kernel_w;
  let taps = dims.kernel_t * khw;
${tI(n)}
  // The loop bounds are uniform (dims is a uniform buffer) \u2014 needed for the inner
  // workgroupBarrier to meet WGSL's uniformity requirement
  let tiles = (cin4 + ${r-1}u) / ${r}u;
  for (var tap = 0u; tap < taps; tap = tap + 1u) {
    // The tap's offsets into the input (dilated, minus the padding \u2014 the decomposition of
    // src/kernels/gemm.ts conv3dKDecode, with ci taken out of the flat k)
    let kt = i32((tap / khw) * dims.dilation_t) - i32(dims.padding_t);
    let ks = tap % khw;
    let ky = i32((ks / dims.kernel_w) * dims.dilation_h) - i32(dims.padding_h);
    let kx = i32((ks % dims.kernel_w) * dims.dilation_w) - i32(dims.padding_w);
${rI(n)}
    // The i32 accumulator is reset per tap (|acci| \u2264 Cin\xB7127\xB7128 \u2014 limit: CONV3D_I8A8_MAX_CHANNELS_IN)
${ka(n).replace(/^/gm,"  ")}
    for (var t = 0u; t < tiles; t = t + 1u) {
${nI(n)}
      workgroupBarrier();
${Po(n).replace(/^/gm,"  ")}
      workgroupBarrier();
    }
${oI(n)}
  }
${aI(n,e)}
}
`},l0=(e,t,n)=>{let r=JT(e.timeOut*e.heightOut*e.widthOut);return{v4:r,key:eI(r,t,n),wgsl:sI(r,t,n)}},u0=e=>{if(e.channelsIn%N!==0)throw new $(`conv3d i8a8 params: channels_in must be a multiple of ${N} (${e.channelsIn})`);if(e.channelsIn>Fh)throw new $(`conv3d i8a8 params: channels_in=${e.channelsIn} exceeds the i32 reduction guard ${Fh}`);return Xu(e)},p0=(e,t,n,r)=>[D(e.timeOut*e.heightOut*e.widthOut,de(t),n,r),D(e.channelsOut,pe(t),n,r),1];var w=class extends Error{name="ExecutionError"},_e=e=>typeof e=="number"?String(e):typeof e=="string"?JSON.stringify(e):typeof e,Yd=(e,t)=>e.map(n=>typeof n=="number"?n:Wl(Sn(n),t)),Zr=(e,t)=>{let n=e.inputs.find(o=>o.name===t);if(n!==void 0)return{dtype:n.dtype,shape:n.shape};if(!Object.hasOwn(e.values,t))throw new w(`Value '${t}' has no declaration`);let r=e.values[t];return{dtype:r.dtype,shape:r.shape}},g0=(e,t,n,r)=>{let o=t.ins.map(s=>Zr(e,s).dtype),a=t.outs.map(s=>Zr(e,s).dtype);return{inputs:o,outputs:gh(n,t,o,a,r)}},Zu=e=>{e.nodes.forEach((t,n)=>{let r=`nodes[${n}] (${t.op})`,o=Bu(t,r);g0(e,t,o,r),o.kind==="symPrefixSlice"&&fI(e,t,r),(o.kind==="slice"||o.kind==="flip")&&mI(e,t,o.kind,r),o.kind==="cat"&&gI(e,t,r),o.kind==="conv3d"&&iI(t,r),o.kind==="gatedDeltaScan"&&dI(e,t,r),o.kind==="expertLinear"&&(cI(e,t,r),lI(e,t,r))}),uI(e),pI(e);for(let t of e.inputs)if(!Bd.includes(t.dtype))throw new w(`Input '${t.name}': semantic dtype '${t.dtype}' cannot be transferred (${Bd.join(" / ")} only)`)},iI=(e,t)=>{let{groups:n}=Do(e.attrs,t);if(n!==1)throw new w(`${t}: conv3d groups ${n} cannot run on the GPU (the implemented subset is the groups == 1 implicit GEMM only; the CPU reference holds the semantics)`)},dI=(e,t,n)=>{for(let[r,o]of[["q (dk)",0],["v (dv)",2]]){let a=Zr(e,t.ins[o]).shape,s=a[a.length-1];if(s!==128)throw new w(`${n}: gated_delta_scan head dim of ${r} ${JSON.stringify(s)} cannot run on the GPU (the implemented subset is dk = dv = ${128}; the CPU reference holds the semantics)`)}},cI=(e,t,n)=>{let r=t.ins[1],o=Zr(e,t.ins[2]).shape[0],a=`an ${t.op} index MUST be output 1 of a topk over the weight's E (${JSON.stringify(o)})`,s=e.nodes.find(c=>c.outs.includes(r));if(s===void 0){let c=e.inputs.some(l=>l.name===r)?"a graph input":Object.hasOwn(e.initializers,r)?"an initializer":"no node";throw new w(`${n}: index '${r}' comes from ${c}; ${a}`)}if(s.op!=="topk"||s.outs.indexOf(r)!==1)throw new w(`${n}: index '${r}' is output ${s.outs.indexOf(r)} of ${s.op}; ${a}`);let i=Zr(e,s.ins[0]).shape,d=i[i.length-1];if(typeof o!="number"||d!==o)throw new w(`${n}: index '${r}' comes from a topk over ${JSON.stringify(d)} values; ${a}`)},lI=(e,t,n)=>{let r=t.ins[2],o=Zr(e,r).shape[2],a=Object.hasOwn(e.initializers,r)?e.initializers[r].storage:void 0,s=a===void 0?"f32":Wn(a.codec),i=s==="i4"||s==="i4f16"?32:4,d=s==="i4"||s==="i4f16"?a?.groupSize:void 0;if(typeof o!="number"||o%i!==0||d!==void 0&&o%d!==0)throw new w(`${n}: ${t.op} input width ${JSON.stringify(o)} of weight '${r}' (${s}${d===void 0?"":`, group ${d}`}) cannot run on the GPU (the implemented subset is a multiple of ${i}${d===void 0?"":" and of the group"}; the CPU reference holds the semantics)`)},uI=e=>{let t=Object.keys(e.states),n=t.filter(r=>e.states[r].external);if(e.nodes.forEach((r,o)=>{let a=Object.values(r.states);if(a.length===0)return;let s=`nodes[${o}] (${r.op})`,i=fn(r.attrs,s);for(let d of a){let c=e.states[d].external;if(i&&!c)throw new w(`${s}: a readonly attention reads the non-external state slot '${d}' (readonly is only for slots of the context borrowed from)`);if(!(i||!c))throw new w(r.op===Xt?`State slot '${d}': external, yet ${Xt} (${s}) is present (only the lender may write to a borrowed slot)`:`${s}: external state slot '${d}' is read by the non-readonly ${r.op} (the only readers of an external slot are attentions with attrs.readonly)`)}}),!(n.length===0||n.length===t.length))throw new w(`State slots mix external and non-external slots (external: [${n.join(", ")}] / own: [${t.filter(r=>!e.states[r].external).join(", ")}]) \u2014 a borrowing context has no slots of its own`)},pI=e=>{let t=new Set(Object.keys(e.states).filter(r=>e.states[r].external)),n=new Map;e.nodes.forEach((r,o)=>{let a=Object.values(r.states);if(a.length===0)return;let s=Wt(r.attrs,`nodes[${o}] (${r.op})`);for(let i of a){let d=n.get(i)??[];d.push({index:o,op:r.op,appends:r.op===Xt,window:s}),n.set(i,d)}});for(let[r,o]of n){let a=o.filter(i=>i.appends);if(t.has(r)){f0(r,o);continue}if(a.length>1)throw new w(`State slot '${r}': ${Xt} appears ${a.length} times (nodes[${a.map(i=>i.index).join("], nodes[")}]) \u2014 at most once per step`);if(a.length===0)throw new w(`State slot '${r}': no ${Xt} at all (readers nodes[${o.map(i=>i.index).join("], nodes[")}] only) \u2014 a slot with readers MUST have exactly one terminal ${Xt} (without a writer the readers read an uninitialised past and only the logical length advances)`);let s=o[o.length-1];if(!s.appends)throw new w(`State slot '${r}': after ${Xt} (nodes[${a[0].index}]) comes the reader nodes[${s.index}] (${s.op}) (the append MUST be the last node touching the slot)`);f0(r,o)}},f0=(e,t)=>{let n=t[0],r=t.find(a=>a.window!==n.window);if(r===void 0)return;let o=a=>`nodes[${a.index}] (${a.op}): ${a.window??"undeclared"}`;throw new w(`State slot '${e}': attrs.window disagrees (${o(n)} / ${o(r)}) \u2014 the logical col \u2192 physical row mapping MUST use the same formula for reads and writes`)},fI=(e,t,n)=>{let{sym:r,slices:o}=Sd(t.attrs,n);if(!e.symbols.includes(r))throw new w(`${n}: sym_prefix_slice sym '${r}' is not in graph.symbols [${e.symbols.join(", ")}]`);let a=Zr(e,t.ins[0]).shape;if(a.some(s=>typeof s!="number"))throw new w(`${n}: sym_prefix_slice input '${t.ins[0]}' has a symbolic dimension in its declared shape [${a.join(",")}] (the input must be a static shape baked at Tmax)`);for(let s of o)if(s.dim>=a.length)throw new w(`${n}: sym_prefix_slice dim ${s.dim} is outside the input rank ${a.length}`)},mI=(e,t,n,r)=>{let o=n==="slice"?Gn(t.attrs,r).dim:Oa(t.attrs,r);for(let a of t.ins){let s=Zr(e,a).shape;if(o<s.length&&typeof s[o]!="number")throw new w(`${r}: ${t.op} axis ${o} of input '${a}' is symbolic in the declaration [${s.join(",")}] (slicing a symbolic axis is the job of sym_prefix_slice)`)}},gI=(e,t,n)=>{let r=Sr(t.attrs,n),o;for(let a of t.ins){let s=Zr(e,a).shape;if(r>=s.length)continue;let i=s[r];if(typeof i=="number")continue;let d=Sn(i);if(o!==void 0&&o!==d.sym)throw new w(`${n}: ${t.op} concatenation axis ${r} mixes different symbols (${o} and ${d.sym}) (input '${a}' declared [${s.join(",")}]) \u2014 the sum does not fit the dimension language coeff\xB7sym+offset`);o=d.sym}},h0=e=>{let t=new Map;for(let n of e.inputs)t.set(n.name,n.dtype);for(let[n,r]of Object.entries(e.values))t.set(n,r.dtype);return t},y0=e=>{let t=new Map;for(let n of e.nodes){let r=it.get(n.op);if(r===void 0)continue;let o=n.ins[r];if(o===void 0||!Object.hasOwn(e.initializers,o))continue;let a=th.get(n.op);if(a===void 0)throw new w(`Op '${n.op}' has no channel axis definition for per-channel scales`);let s=t.get(o);if(s!==void 0&&s!==a)throw new w(`Initializer '${o}': consumers disagree on the channel axis (${s} and ${a})`);t.set(o,a)}return t},Qd=e=>{let t=new Set,n=new Set(e.outputs);for(let r of e.nodes)r.ins.forEach((o,a)=>{if(!Object.hasOwn(e.initializers,o))return;let s=e.initializers[o].storage;if(r.op!=="conv3d"||a!==1||s===void 0){n.add(o);return}let i=e.values[o].shape.map(Number),{groups:d}=Do(r.attrs,`nodes (${r.op})`);Wn(s.codec)==="i8"&&Uh(i[1],d)?t.add(o):n.add(o)});return new Set([...t].filter(r=>!n.has(r)))},b0=e=>{let t=new Set(Object.keys(e.initializers)),n=new Set,r=new Set(e.outputs);for(let o of e.nodes){let a=it.get(o.op);o.ins.forEach((s,i)=>{t.has(s)&&(i===a?n.add(s):r.add(s))})}for(let o of r)n.delete(o);return n},hI=new Set([At,kr,$r,Le]),yI=e=>hI.has(e.op)&&(e.op!==$r||Ta(e.attrs,`nodes (${e.op})`).groups===1),w0=e=>{let t=new Set,n=new Set;for(let r of e.nodes){let o=it.get(r.op);if(o===void 0)continue;let a=r.ins[o];a===void 0||!Object.hasOwn(e.initializers,a)||(r.op===At||r.op===kr?t:n).add(a)}for(let r of n)t.delete(r);return t},k0=e=>{let t=new Set,n=new Set;for(let r of e.nodes){let o=it.get(r.op);if(o===void 0)continue;let a=r.ins[o];a===void 0||!Object.hasOwn(e.initializers,a)||(yI(r)?t:n).add(a)}for(let r of n)t.delete(r);return t},$0=e=>{let t=it.get(Le),n=new Set;for(let r of e.nodes){if(r.op!==Le||t===void 0)continue;let o=r.ins[t];o!==void 0&&Object.hasOwn(e.initializers,o)&&n.add(o)}return n},v0=e=>{let t=it.get(Le),n=new Set,r=new Set;for(let o of e.nodes)o.ins.forEach((a,s)=>{Object.hasOwn(e.initializers,a)&&(o.op===Le&&s===t?n:r).add(a)});for(let o of r)n.delete(o);return n},Ds=e=>{let t=new Map;for(let n of e.nodes)for(let r of n.ins)t.set(r,(t.get(r)??0)+1);return t},m0=(e,t)=>{if(!Number.isSafeInteger(e)||e<0)throw new w(`${t}: dimension ${String(e)} is not a non-negative integer`);return e},Xd=e=>{let t=new Set;for(let n of e.inputs)for(let r of n.shape)typeof r=="string"&&t.add(Sn(r).sym);return new Set(e.symbols.filter(n=>!t.has(n)))},Ju=(e,t)=>{for(let[n,r]of Object.entries(e))if(Object.hasOwn(t,n)&&t[n]!==r)throw new w(`Symbol '${n}' differs between the GenerationContext binding ${r} and the run's resolved value ${t[n]} (a symbol that appears in both states and inputs must have the same value at both binding points)`)},S0=(e,t,n={},r)=>{let o=new Set(e.symbols),a=Object.create(null),s=Xd(e);for(let[d,c]of Object.entries(n)){if(!o.has(d))throw new w(`Binding '${d}' is not in the graph's symbols [${e.symbols.join(", ")}]`);if(s.has(d))throw new w(`Binding '${d}' is a states-only symbol \u2014 its binding point is createGenerationContext(spec.bindings); it cannot be given in the run / enqueue bindings`);a[d]=m0(c,`Binding '${d}'`)}let i=new Set(e.inputs.map(d=>d.name));for(let d of[...Object.keys(t),...r??[]])if(!i.has(d))throw new w(`'${d}' is not a graph input`);for(let d of e.inputs){if(r?.has(d.name)===!0)continue;if(!Object.hasOwn(t,d.name))throw new w(`Input '${d.name}' was not passed`);let c=t[d.name];if(c.length!==d.shape.length)throw new w(`Input '${d.name}': rank ${c.length} differs from the declaration [${d.shape.join(",")}]`);d.shape.forEach((l,u)=>{let p=`Input '${d.name}' dimension ${u}`,f=m0(c[u],p);if(typeof l=="number")return;let m=Sn(l),g=Ul(m,f);if(g===void 0)throw new w(`${p}: actual ${f} does not have the declared form '${l}' (needs a length divisible by ${m.coeff} and at least ${m.offset})`);if(!Object.hasOwn(a,m.sym)){a[m.sym]=g;return}if(a[m.sym]!==g)throw new w(`${p}: conflicting bindings for symbol '${m.sym}' (${a[m.sym]} and ${g})`)})}for(let d of e.symbols)if(!s.has(d)&&!Object.hasOwn(a,d))throw new w(`Symbol '${d}' could not be bound from the input shapes`);for(let d of e.inputs){if(r?.has(d.name)===!0)continue;let c=Yd(d.shape,a),l=t[d.name];if(c.some((u,p)=>u!==l[p]))throw new w(`Input '${d.name}': shape [${l.join(",")}] does not match the declaration [${d.shape.join(",")}] (after binding [${c.join(",")}])`)}return a},Fs=(e,t,n)=>{let r=new Map;for(let a of e.inputs)r.set(a.name,Yd(a.shape,t));for(let[a,s]of Object.entries(e.values))r.set(a,Yd(s.shape,t));for(let[a,s]of r){let i=1;for(let d of s)if(i*=d,!Number.isSafeInteger(i))throw new w(`Value '${a}': the element count of shape [${s.join(",")}] exceeds the safe integer range`)}let o=e.nodes.map((a,s)=>{let i=`nodes[${s}] (${a.op})`,d=Bu(a,i),c=a.ins.map(f=>{let m=r.get(f);if(m===void 0)throw new w(`${i}: shape of input '${f}' is unresolved`);return m}),l=a.outs.map(f=>{let m=r.get(f);if(m===void 0)throw new w(`${i}: output '${f}' has no declaration`);return m}),u=bh(d,c,i,{declared:l[0],attrs:a.attrs,bindings:t,states:a.states,stateShapes:n});if(u.length!==l.length)throw new w(`${i}: output shape computation returned ${u.length} shapes (${l.length} declared)`);l.forEach((f,m)=>{let g=u[m];if(f.length!==g.length||f.some((y,h)=>y!==g[h]))throw new w(`${i}: output '${a.outs[m]}': computed shape [${g.join(",")}] does not match the declaration [${f.join(",")}]`)});let p=g0(e,a,d,i);return{node:a,contract:d,inputShapes:c,inputDtypes:p.inputs,outputs:a.outs.map((f,m)=>({name:f,shape:u[m],dtype:p.outputs[m]}))}});return{bindings:t,shapes:r,nodes:o}};var Zd=e=>({linearCompute:e.linearCompute??"f32",linearGemvReduce:e.linearGemvReduce??"sequential",integerGemv:e.integerGemv??!1,linearGemvPlanes:e.linearGemvPlanes??!1,linearGemvRowsThreadTarget:e.linearGemvRowsThreadTarget}),Ws=(e,{weightStorage:t,groupSize:n,n:r,k:o},a)=>{if(t==="i2"&&a!=="f32")return"linear: i2 residency supports only linearCompute 'f32'";if(a==="f16"&&(t==="i8"||t==="i4"))return`linear ${e}: linearCompute 'f16' cannot be combined with ${t}-resident weights (${t==="i8"?"w8a16":"w4a16"} is not implemented). Set linearCompute to 'a8', or store this weight as f32 / f16 / bf16`;if(Hd(a,t,o)){if(t==="i8"&&o>gt)return`linear i8a8 ${e}: k=${o} exceeds the i32 reduction guard ${gt} of the i8a8 path (set linearCompute to 'f32', or take this linear off i8 residency)`;if(t==="i4"&&n!==void 0&&n>Fd)return`linear i8a8 ${e}: group_size ${n} exceeds the i32 reduction guard ${Fd} of the w4a8 path (set linearCompute to 'f32')`;if(t==="i4"&&r*o>Rh)return`linear i8a8 ${e}: the weight's ${r*o} elements exceed the u32 element index of the w4a8 path (${Rh}; set linearCompute to 'f32')`}},x0=(e,t,n)=>{for(let r of e){if(r.contract.kind!=="linear")continue;let o=it.get(r.node.op),a=o===void 0?void 0:t.get(r.node.ins[o]);if(a===void 0||a.storage==="i4f16")continue;let[s,i]=r.inputShapes,d=Ws(`[${s.join(",")}] \xD7 [${i.join(",")}]`,{weightStorage:a.storage,groupSize:a.storage==="i4"?a.groupSize:void 0,n:i[0],k:i[1]},n);if(d!==void 0)return d}},jh=e=>e>=1&&e<=Eo,ep=(e,t,n,r)=>{let{m:o,n:a,k:s,knobs:i,linearGemv:d}=e,c=i.linearGemvReduce==="parallel-subgroup32"&&!Kn(t),l=i.linearGemvReduce!=="sequential"?Fg(d,t,o,a,s,n):void 0,u=o===1||l!==void 0?void 0:z$(d,t,o,a,i.linearGemvRowsThreadTarget),p=u??Dg(d,{storage:t,n:a,k:s}),f=l!==void 0&&!c&&r===void 0?nv(d,t,o,a,s,n):void 0,m=l!==void 0&&!c&&r===void 0&&(f!==void 0||tv(d,t,o,a,s,n)!==void 0);return{id:l!==void 0?c?"gemv-parallel-subgroup32":r!==void 0?"gemv-parallel-packed":m?"gemv-parallel-staged":"gemv-parallel":u===void 0?"gemv-m1":"gemv-rows",storage:t,groupSize:n,lanes:l,variant:p,rowsVariant:u,...f===void 0?{}:{parallelRows:f}}},bI=[{refuse:({packed:e,planes:t,where:n})=>e!==void 0&&t!==void 0?`${n}: declared as packed activations but is a byte-plane GEMV linear, which reads f32 activations`:void 0},{refuse:e=>{let{packed:t,knobs:n,linearGemv:r,integer:o,weightStorage:a,groupSize:s,m:i,n:d,k:c,where:l}=e;return t===void 0||t.role==="read"&&n.linearGemvReduce==="parallel"&&n.linearCompute==="f32"&&(o!==void 0||ev(r,a,i,d,c,s)!==void 0)?void 0:`${l}: declared as packed activations but lands on neither the parallel GEMV nor the integer GEMV`}},{choose:({packed:e,integer:t})=>e!==void 0&&t!==void 0?{id:"integer-gemv",variant:t}:void 0},{refuse:({prologue:e,i8a8:t,k:n,where:r})=>e!==void 0&&!(t&&Gh(n))?`${r}: declared with a ${e.op} prologue (perf-ledger F-4) but does not take the i8a8 path with a prologue-eligible row`:void 0},{choose:({i8a8:e})=>e?{id:"i8a8"}:void 0},{refuse:({operands:e,weightStorage:t,groupSize:n,n:r,k:o,knobs:a})=>Ws(e,{weightStorage:t,groupSize:n,n:r,k:o},a.linearCompute)},{choose:e=>{let{m:t,n,weightStorage:r,compute:o,v4:a,k:s,knobs:i,linearGemv:d}=e;if(!Kn(r)||o!=="f32"||!a||s<=0||s%Je(r)!==0)return;let c=i.linearGemvReduce!=="sequential"&&xa(d,r,t,n,s)!==void 0;return t===1||c?ep(e,r,void 0,void 0):void 0}},{choose:({planes:e})=>e!==void 0?{id:"planes-gemv",variant:e}:void 0},{choose:e=>{let{m:t,weightStorage:n,compute:r,v4:o,k:a,packed:s}=e;return jh(t)&&n==="i2"&&r==="f32"&&o&&a%Je("i2")===0?ep(e,"i2",void 0,s):void 0}},{choose:e=>{let{m:t,weightStorage:n,compute:r,v4:o,k:a,groupSize:s,packed:i}=e,d=Je("i4");return jh(t)&&n==="i4"&&r==="f32"&&o&&s!==void 0&&s%d===0&&a%d===0?ep(e,"i4",s,i):void 0}},{choose:e=>{let{m:t,weightStorage:n,compute:r,v4:o,k:a,packed:s}=e;return jh(t)&&n==="i8"&&r==="f32"&&o&&a%Je("i8")===0?ep(e,"i8",void 0,s):void 0}},{choose:({compute:e,v4:t,groupSize:n})=>({id:e==="f16"?"gemm-f16":"gemm-f32",compute:e,v4:t,groupSize:n})}],Us=e=>{let{plan:t,weightStorage:n,groupSize:r,knobs:o}=e,[a,s]=t.inputShapes,i=s[0],d=s[1],c=`[${a.join(",")}] \xD7 [${s.join(",")}]`,l={...e,m:L(a.slice(0,-1)),n:i,k:d,operands:c,where:`linear ${c}`,v4:un(d,i),compute:o.linearCompute==="f16"?"f16":"f32",integer:Yu(o.integerGemv,t,n,r),planes:Qu(o.linearGemvPlanes,t,n),i8a8:Hd(o.linearCompute,n,d)};for(let u of bI){if("refuse"in u){let f=u.refuse(l);if(f!==void 0)return{refusal:f};continue}let p=u.choose(l);if(p!==void 0)return{choice:p}}return{refusal:`${l.where}: no linear strategy applies`}},_0=e=>{let t=Us(e);if("refusal"in t)throw new w(t.refusal);return t.choice};var tp=[{binding:1,operand:"x"},{binding:2,operand:"weight"},{binding:3,operand:"bias"},{binding:4,operand:"out"},{binding:xt,operand:"weightScale"}],Jd={items:1,tile:1},np=(e,t)=>{let{x:n,weight:r,m:o,n:a,k:s}=t,i=`[${n.join(",")}] \xD7 [${r.join(",")}]`;switch(e.id){case"integer-gemv":return vI(`linear gemv integer ${i}`,e.variant,o,a,s,A0(t.packedScale,e.id));case"i8a8":return AI(i,o,a,s,t.weightStorage,t.groupSize,t.prologue,t.geometryProfile,t.linearI8a8Dot);case"planes-gemv":return SI(`linear gemv planes ${i}`,e.variant,o,a,s);case"gemm-f32":case"gemm-f16":return kI(`linear ${i}`,o,a,s,t.weightStorage,e.v4,e.compute,e.groupSize,t.geometryProfile);default:return $I(`linear gemv ${i}`,e,o,a,s,e.id==="gemv-parallel-packed"?A0(t.packedScale,e.id):void 0)}},wI={"integer-gemv":!1,i8a8:!0,"planes-gemv":!1,"gemm-f32":!1,"gemm-f16":!1,"gemv-m1":!1,"gemv-rows":!1,"gemv-parallel":!1,"gemv-parallel-packed":!1,"gemv-parallel-staged":!1,"gemv-parallel-subgroup32":!1},R0=e=>wI[e.id],A0=(e,t)=>{if(e===void 0)throw new w(`linear: the strategy ${t} was chosen without a packed pairing`);return e},kI=(e,t,n,r,o,a,s,i,d)=>{let c=rd(d,{m:t,n,k:r,batch:1});return{where:e,temps:[],dispatches:[{key:d1(o,a,s,t,i,c),wgsl:()=>c1(o,a,s,t,i,c),params:l1(t,n,r),bindings:tp,grid:{kind:"tiled",axes:[{items:n,tile:Q(c)},{items:t,tile:Y(c)},Jd]}}]}},$I=(e,t,n,r,o,a)=>{let{storage:s,groupSize:i,lanes:d,variant:c,rowsVariant:l,parallelRows:u}=t,p=t.id==="gemv-parallel-subgroup32",f=t.id==="gemv-parallel-staged";if(u!==void 0&&(!f||d===void 0))throw new w(`${e}: a row block of ${u} rows belongs to the staged parallel form, not ${t.id}`);let m=l?.rows??u??1,g=d!==void 0?p?yv(s,i,d):a!==void 0?sv(s,i,d):u!==void 0?gv(s,i,d,u):f?jg(s,i,d):xs(s,i,d):l===void 0?V$(s,i,c):H$(s,i,l);return{where:e,temps:[],dispatches:[{key:g,wgsl:()=>d!==void 0?p?bv(s,i,d):a!==void 0?iv(s,i,d):u!==void 0?hv(s,i,d,u):f?lv(s,i,d):rv(s,i,d):l===void 0?Z$(s,i,c):J$(s,i,l),params:a!==void 0?pv(s,n,r,o,a,i):d!==void 0?K$(s,n,r,o,i):vs(s,n,r,o,i),bindings:tp,grid:{kind:"tiled",axes:[{items:r,tile:d===void 0?c.cols:128/d},{items:n,tile:m},Jd]}}]}},vI=(e,t,n,r,o,a)=>({where:e,temps:[],dispatches:[{key:Fu(t,!1),wgsl:()=>ju(t,!1),params:Uu(t,n,r,o,a),bindings:tp,grid:{kind:"tiled",axes:[{items:Wu(r,t),tile:1},{items:n,tile:1},Jd]}}]}),SI=(e,t,n,r,o)=>({where:e,temps:[],dispatches:[{key:k1(t),wgsl:()=>S1(t),params:v1(n,r,o),bindings:tp,grid:{kind:"tiled",axes:[{items:$1(r,t),tile:1},{items:n,tile:1},Jd]}}]}),xI=(e,t)=>{if(t!==void 0)return{key:F1(t.op,e),wgsl:()=>W1(t.op,e),rowsPerGroup:1};let n=Da(e);return{key:Kd(n),wgsl:()=>Vd(n),rowsPerGroup:n.rowsPerGroup}},_I=(e,t,n,r)=>{let o=Gv(e,t);return n==="i4"&&r!==void 0&&r%o.tileK!==0?Ft("linear"):o},AI=(e,t,n,r,o,a,s,i,d)=>{let c=`linear i8a8 ${e}`,l=Ws(e,{weightStorage:o,groupSize:a,n,k:r},"a8");if(l!==void 0)throw new w(l);let u=x1(t,r),p={temp:0},f={temp:1},m=xI(r,s),g=zo(t,r),y=_1(n),h=_I(i,t,o,a),b=d==="dp4a",k=A1(h,o,r),x=R1(y,b,h,o,a,k);return{where:c,temps:[u.xq,u.xs],dispatches:[{key:m.key,wgsl:m.wgsl,params:g,bindings:[{binding:1,operand:"x"},{binding:2,operand:p},{binding:3,operand:f}],grid:{kind:"gridStride",items:t,workgroupSize:m.rowsPerGroup}},{key:x,wgsl:()=>O1(y,b,h,o,a,k),params:B1(t,n,r,a),bindings:[{binding:1,operand:p},{binding:2,operand:"weight"},{binding:3,operand:"bias"},{binding:4,operand:"out"},{binding:xt,operand:"weightScale"},{binding:Wd,operand:f}],grid:{kind:"tiled",axes:[{items:n,tile:de(h)},{items:t,tile:pe(h)},Jd]}}]}};var ec=4,tc=5,nc=5,rp=e=>e%N===0,op=e=>e%N===0,P0=127,RI=1/P0,rc=e=>e===0?"":` + ${e}u`,E0=e=>Array.from({length:e.regM},(t,n)=>n===0?`  let orow0 = wid.y * ${pe(e)}u + lid.y * ${e.regM}u;`:`  let orow${n} = orow0 + ${n}u;`).join(`
`),O0=e=>{let t=e.regN/N;return Array.from({length:t},(n,r)=>r===0?`  let ocq0 = wid.x * ${de(e)/N}u + lid.x * ${t}u;`:`  let ocq${r} = ocq0 + ${r}u;`).join(`
`)},B0=(e,t,n)=>{let r=pe(e),o=st(e),a=Array.from({length:Yt(e)},(s,i)=>`  let arow${i} = ${i===0?`wid.y * ${r}u + ar`:`arow0 + ${i*o}u`};
  let arow_base${i} = ${t} + arow${i} * k4;`).join(`
`);return`  // ${n} (${r} rows \xD7 ${ge(e)} packs over ${Tn(e)} threads in ${Yt(e)} rounds)
  let ar = tid / ${ge(e)}u;
  let ap = tid % ${ge(e)}u;
  let sa_at = ap * ${r}u + ar;
${a}`},C0=(e,t,n,r)=>{let o=de(e),a=st(e),s=Array.from({length:Qt(e)},(i,d)=>`  let wcol${d} = ${d===0?`wid.x * ${o}u + wc`:`wcol0 + ${d*a}u`};
  let ${n}${d} = ${t} + wcol${d} * k4;`).join(`
`);return`  // B tile assignment (${o} columns \xD7 ${ge(e)} packs over ${Tn(e)} threads in ${Qt(e)} rounds).
  // ${r}
  let wc = tid / ${ge(e)}u;
  let wp = tid % ${ge(e)}u;
  let sb_at = wp * ${o}u + wc;
${s}`},PI=(e,t)=>{let n=st(e),r=Array.from({length:Yt(e)},(o,a)=>`    var av${a} = 0u;
    if (arow${a} < dims.m && apack < k4) {
      av${a} = ${t}[arow_base${a} + apack];
    }
    sa[sa_at${rc(a*n)}] = av${a};`).join(`
`);return`    let apack = t * ${ge(e)}u + ap;
${r}`},T0=(e,t,n,r)=>{let o=st(e),a=Array.from({length:Qt(e)},(s,i)=>`    var bv${i} = 0u;
    if (wcol${i} < dims.n && ${r}pack < k4) {
      bv${i} = ${t}[${n}${i} + ${r}pack];
    }
    sb[sb_at${rc(i*o)}] = bv${i};`).join(`
`);return`    let ${r}pack = t * ${ge(e)}u + wp;
${a}`},ap=(e,t,n="f32",r=Ft("attention_qk"),o=!1)=>`attention_qk:v3:i8a8:${wa(r,e)}:${t?"dp4a":"dp4aEmu"}${ga(n)}${o?":rwa":""}`,I0=e=>e%N===0,EI=(e,t,n)=>{let{regM:r,regN:o}=e,a=o/N,s=E0(e);if(t){let c=Array.from({length:a},(l,u)=>{let p=Array.from({length:r},(f,m)=>`    if (orow${m} < dims.m) {
      ${ou("s",n,`sbase + orow${m} * n4 + ocq${u}`,`vec4<f32>(acc${m}_${u}) * ((qscale[qsbase + orow${m}] * dims.scale) * ks)`)}
    }`).join(`
`);return`  if (ocq${u} < n4) {
    // n % ${N} == 0 and ocq${u} < n4, so oc + ${N-1} < n.
    // MUST: the half scale goes to **both** q and k on the dequant side (the column side once, here)
    let oc = ocq${u} * ${N}u;
    let ks = vec4<f32>(
      kscale[ksbase + oc],
      kscale[ksbase + oc + 1u],
      kscale[ksbase + oc + 2u],
      kscale[ksbase + oc + 3u],
    ) * dims.scale;
    // MUST: fold qs'\xB7ks' into one f32 first, then multiply f32(acc) by it (no bias, so no fma)
${p}
  }`}).join(`
`);return`${O0(e)}
${s}
${c}`}let i=["x","y","z","w"],d=Array.from({length:r},(c,l)=>{let u=Array.from({length:o},(p,f)=>{let m=rc(f),g=`acc${l}_${Math.floor(f/N)}.${i[f%N]}`;return`    if (ocol${m} < dims.n) {
      s[obase + ocol${m}] = f32(${g}) * (qs * (kscale[ksbase + ocol${m}] * dims.scale));
    }`}).join(`
`);return`  if (orow${l} < dims.m) {
    let obase = sbase + orow${l} * dims.n;
    // MUST: fold qs'\xB7ks' into one f32 first, then multiply f32(acc) by it (no bias, so no fma)
    let qs = qscale[qsbase + orow${l}] * dims.scale;
${u}
  }`}).join(`
`);return`  let ocol = wid.x * ${de(e)}u + lid.x * ${o}u;
${s}
${d}`},sp=(e,t,n="f32",r=Ft("attention_qk"),o=!1)=>{ha("attention_qk i8a8",n,e),yr(r,"attention_qk i8a8");let a=ge(r),s=o?"dims.rows_full":"dims.m";return`// karume attention_qk (S[b,m,n] = q[b,m,d] \xB7 k[b,n,d]\u1D40, integer dot product of per-token i8 q and k${t?"":" (emulated)"}, half scale on the dequant side${_o(n)}${o?", row window a":""}, ${$a(r)}${e?" + vec4":""})
struct Dims {
  m: u32,
  n: u32,
  k: u32,
  scale: f32,
${o?ks:""}}
@group(0) @binding(0) var<uniform> dims: Dims;
@group(0) @binding(1) var<storage, read> qq: array<u32>;
@group(0) @binding(2) var<storage, read> kq: array<u32>;
@group(0) @binding(3) var<storage, read_write> s: array<${Ao(n,e?"vec4<f32>":"f32")}>;
@group(0) @binding(${ec}) var<storage, read> qscale: array<f32>;
@group(0) @binding(${tc}) var<storage, read> kscale: array<f32>;
${nu("s",n)}
${jo(t)}

// Shared tiles are laid out **[pack][row] / [pack][column]** (as in linear's i8a8 \u2014 the inner reads
// get word stride ${N} and bank conflicts drop from 8-way to 2-way)
var<workgroup> sa: array<u32, ${a*pe(r)}>;
var<workgroup> sb: array<u32, ${a*de(r)}>;

@compute @workgroup_size(${r.wgX}, ${r.wgY})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>,
) {
  let tid = lid.y * ${r.wgX}u + lid.x;
  // Eligibility requires D % 4 == 0, so a row always starts on a word boundary (the i8 payload
  // packs 4 per flat index)
  let k4 = dims.k / ${N}u;
${e?`  let n4 = dims.n / ${N}u;
`:""}  // The batch axis folding B and H (uniform per workgroup \u2014 a precondition for the inner
  // workgroupBarrier to meet WGSL's uniformity requirement). MUST: the q / k payloads count in
  // **packs**, the scales in rows, S in elements${e?" (quads in v4)":""} \u2014 mixing up the units
  // reads and writes the next head when B\xB7H \u2265 2 (a wrong value without an exception, invisible
  // to tests with B=H=1)
  let qbase = wid.z * ${s} * k4${o?" + dims.row_offset * k4":""};
  let kbase = wid.z * dims.n * k4;
  let qsbase = wid.z * ${s}${o?" + dims.row_offset":""};
  let ksbase = wid.z * dims.n;
  let sbase = wid.z * dims.m * ${e?"n4":"dims.n"};
${B0(r,"qbase","q tile assignment")}
${C0(r,"kbase","krow_base","k is read as [N,D] as is (the contiguous direction D is the pack direction, so **no transpose is needed**)")}
  // The loop condition is uniform (dims is a uniform buffer) \u2014 needed for the inner
  // workgroupBarrier to meet WGSL's uniformity requirement
  let tiles = (k4 + ${a-1}u) / ${a}u;
${ka(r)}
  for (var t = 0u; t < tiles; t = t + 1u) {
    // Zero-fill out of range (dot4I8Packed(0, x) == 0, so the result is exact even with a K remainder)
${PI(r,"qq")}
${T0(r,"kq","krow_base","k")}
    workgroupBarrier();
${Po(r)}
    workgroupBarrier();
  }
${EI(r,e,n)}
}
`},ip=(e,t,n,r,o)=>{if(!Number.isFinite(Math.fround(r)))throw new $(`attention_qk i8a8 params: scale must be a finite number as f32 (${r})`);if(!Number.isSafeInteger(n)||n<0||n%4!==0)throw new $(`attention_qk i8a8 params: k must be a non-negative integer multiple of 4 (${n})`);if(n>gt)throw new $(`attention_qk i8a8 params: k=${n} exceeds the i32 reduction guard ${gt}`);let a=Ce("attention_qk",e,t,n);if(o===void 0)return new Float32Array(a.buffer)[3]=r,a;Ro("attention_qk i8a8 row window params",e,o);let s=new Uint32Array(8);return s.set(a.subarray(0,3)),new Float32Array(s.buffer)[3]=r,s[4]=o.offset,s[5]=o.rowsFull,s},dp=(e,t,n="f32",r=Ft("attention_pv"),o=!1)=>`attention_pv:v3:i8a8:${wa(r,e)}:${t?"dp4a":"dp4aEmu"}${ga(n)}${o?":rwc":""}`,N0=e=>e%N===0,OI=(e,t)=>{let n=st(e),r=(a,s)=>`round(exp(raw${a}.${s} - row_max${a}) * ${P0}.0)`,o=Array.from({length:Yt(e)},(a,s)=>`    var av${s} = 0u;
    if (arow${s} < dims.m && apack < k4) {
      let raw${s} = ${ru("s",t,`arow_base${s} + apack`)};
      // P\u0303's scale is **fixed at 1/127** (the in-row max is exp(0) = 1 by construction \u2014 no amax).
      // There is not a single division, so this stays outside WGSL's 2.5 ULP problem
      let p${s} = vec4<f32>(
        ${["x","y","z","w"].map(i=>r(s,i)).join(`,
        `)},
      );
      av${s} = pack4xI8(vec4<i32>(p${s}));
    }
    sa[sa_at${rc(s*n)}] = av${s};`).join(`
`);return`    // Zero-fill out of range (qP = 0 adds nothing to the dot product, so the result is exact
    // even with a K remainder)
    let apack = t * ${ge(e)}u + ap;
${o}`},BI=e=>Array.from({length:Yt(e)},(t,n)=>`  let stat_at${n} = select(0u, (rbase + arow${n}) * 2u, arow${n} < dims.m);
  let row_max${n} = stats[stat_at${n}];`).join(`
`),CI=(e,t)=>{let{regM:n,regN:r}=e,o=r/N,a=E0(e),s=(c,l)=>`${l}let prow = stats[(rbase + orow${c}) * 2u + 1u] * ${RI};`;if(t){let c=Array.from({length:o},(l,u)=>{let p=Array.from({length:n},(f,m)=>`    if (orow${m} < dims.m) {
${s(m,"      ")}
      o[obase + orow${m} * n4 + ocq${u}] = vec4<f32>(acc${m}_${u}) * (prow * vs);
    }`).join(`
`);return`  if (ocq${u} < n4) {
    // D % ${N} == 0 and ocq${u} < n4, so oc + ${N-1} < D.
    // MUST: the column scale is a **row** of V\u1D40 = (b, h, d) (= V's per-column scale). Mixing it
    // up with the row scale raises no exception
    let oc = ocq${u} * ${N}u;
    let vs = vec4<f32>(
      vscale[vsbase + oc],
      vscale[vsbase + oc + 1u],
      vscale[vsbase + oc + 2u],
      vscale[vsbase + oc + 3u],
    );
    // MUST: fold prow\xB7vs into one f32 first, then multiply f32(acc) by it (no bias, so no fma)
${p}
  }`}).join(`
`);return`${O0(e)}
${a}
${c}`}let i=["x","y","z","w"],d=Array.from({length:n},(c,l)=>{let u=Array.from({length:r},(p,f)=>{let m=rc(f),g=`acc${l}_${Math.floor(f/N)}.${i[f%N]}`;return`    if (ocol${m} < dims.n) {
      o[orow_base + ocol${m}] = f32(${g}) * (prow * vscale[vsbase + ocol${m}]);
    }`}).join(`
`);return`  if (orow${l} < dims.m) {
    let orow_base = obase + orow${l} * dims.n;
    // MUST: fold prow\xB7vs into one f32 first, then multiply f32(acc) by it (no bias, so no fma)
${s(l,"    ")}
${u}
  }`}).join(`
`);return`  let ocol = wid.x * ${de(e)}u + lid.x * ${r}u;
${a}
${d}`},cp=(e,t,n="f32",r=Ft("attention_pv"),o=!1)=>{yr(r,"attention_pv i8a8");let a=ge(r),s=e?"n4":"dims.n";return`// karume attention_pv (O[b,m,d] = P[b,m,n] \xB7 v[b,n,d], P\u0303 = round(127\xB7exp(S \u2212 m)) not materialised${t?"":" (emulated)"}, v is per-column i8 (V\u1D40 contiguous)${_o(n)}${o?", row window c":""}, ${$a(r)}${e?" + vec4":""})
struct Dims {
  m: u32,
  n: u32,
  k: u32,
${o?ks:""}}
@group(0) @binding(0) var<uniform> dims: Dims;
// Eligibility requires N % 4 == 0, so a row of S always starts on a quad boundary (the same step
// as P\u0303's packing of 4)
@group(0) @binding(1) var<storage, read> s: array<${Ao(n,"vec4<f32>")}>;
@group(0) @binding(2) var<storage, read> vq: array<u32>;
@group(0) @binding(3) var<storage, read> stats: array<f32>;
@group(0) @binding(4) var<storage, read_write> o: array<${e?"vec4<f32>":"f32"}>;
@group(0) @binding(${nc}) var<storage, read> vscale: array<f32>;
${tu("s",n)}
${jo(t)}

// Shared tiles are laid out **[pack][row] / [pack][column]** (as in \u2460QK / linear's i8a8 \u2014 the inner
// reads get word stride ${N} and bank conflicts drop from 8-way to 2-way)
var<workgroup> sa: array<u32, ${a*pe(r)}>;
var<workgroup> sb: array<u32, ${a*de(r)}>;

@compute @workgroup_size(${r.wgX}, ${r.wgY})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>,
) {
  let tid = lid.y * ${r.wgX}u + lid.x;
  // The reduction axis N counts in quads on the S side and in packs on the vq side (the same step
  // of 4 elements)
  let k4 = dims.k / ${N}u;
${e?`  let n4 = dims.n / ${N}u;
`:""}  // The batch axis folding B and H (uniform per workgroup \u2014 a precondition for the inner
  // workgroupBarrier to meet WGSL's uniformity requirement). MUST: S counts in quads, vq in packs,
  // the row statistics in 2 words per row, vscale in D entries, O in elements${e?" (quads in v4)":""}
  // \u2014 mixing up the units reads and writes the next head when B\xB7H \u2265 2 (a wrong value without an
  // exception, invisible with B=H=1)
  let sbase = wid.z * dims.m * k4;
  let vbase = wid.z * dims.n * k4;
  let rbase = wid.z * dims.m;
  let vsbase = wid.z * dims.n;
  let obase = wid.z * ${o?"dims.rows_full":"dims.m"} * ${s}${o?` + dims.row_offset * ${s}`:""};
${B0(r,"sbase","P\u0303 tile assignment")}
  // Row max m (invariant over the K tile loop, so read once). On the edge tile arow >= M can
  // happen, so the index falls back to 0 (the value read is used only in the arow < M branch)
${BI(r)}
${C0(r,"vbase","vrow_base","columns are D. vq is [D,N] with N contiguous (= the pack direction), so **no transpose is needed**")}
  // The loop condition is uniform (dims is a uniform buffer) \u2014 needed for the inner
  // workgroupBarrier to meet WGSL's uniformity requirement
  let tiles = (k4 + ${a-1}u) / ${a}u;
${ka(r)}
  for (var t = 0u; t < tiles; t = t + 1u) {
${OI(r,n)}
${T0(r,"vq","vrow_base","v")}
    workgroupBarrier();
${Po(r)}
    workgroupBarrier();
  }
${CI(r,e)}
}
`},lp=(e,t,n,r)=>{if(!Number.isSafeInteger(n)||n<0||n%4!==0)throw new $(`attention_pv i8a8 params: k (= N) must be a non-negative integer multiple of 4 (${n})`);if(n>gt)throw new $(`attention_pv i8a8 params: k=${n} exceeds the i32 reduction guard ${gt}`);let o=Ce("attention_pv",e,t,n);if(r===void 0)return o;Ro("attention_pv i8a8 row window params",e,r);let a=new Uint32Array(8);return a.set(o.subarray(0,3)),a[3]=r.offset,a[4]=r.rowsFull,a};var Mn=64,Zn=64,_r=256,Ut=16,Fa=Mn/Ut,TI=_r/Ut,Jn=4,L0=e=>e/(N*Jn),qh=e=>L0(e)+1,Pt=Zn/N,D0=e=>e/Jn+1,oc=TI+1,II=Ut*Jn,G0=127,NI="-3.0e38";var F0=128,ac=(e,t)=>e%64===0&&e<=F0&&t>=1,Wa=e=>e%N===0?"whole":"padded",W0=e=>Math.ceil(e/N),U0=e=>Math.ceil(e/Zn)*Pt,pp=(e,t)=>$t(Mn*qh(e)*16)+$t(Zn*qh(e)*16)+$t(Pt*D0(e)*16)+$t(Pt*oc*16)+(t==="wg"?$t(Mn*Ut*4):0),j0=(e,t,n,r="bhsd",o="whole")=>`attention_online:v2:i8a8:d${t}:r${Mn}k${Zn}:${e?"dp4a":"emu"}:${n}${r==="bshd"?":obshd":""}${o==="padded"?":kpad":o==="tiled"?":ktile":""}`,z0=(e,t,n,r,o,a)=>{if(E("attention_online i8a8",{m:e,n:t,row_offset:n,heads:a??1}),!Number.isFinite(r))throw new $(`attention_online i8a8: scale must be finite (${r})`);if(o!=="tiled"&&o!==Wa(t))throw new $(`attention_online i8a8: N = ${t} takes the '${Wa(t)}' key axis, but the pipeline was compiled for '${o}'`);let s=new Uint32Array(a===void 0?4:8);return s[0]=e,s[1]=t,s[2]=n,new Float32Array(s.buffer,12,1)[0]=r,a!==void 0&&(s[4]=a),s},GI=e=>{if(!ac(e,N))throw new $(`attention_online i8a8: depth ${e} is not eligible (D % 64 == 0 and D \u2264 ${F0})`)},qo=e=>Array.from({length:e},(t,n)=>n),et=qo(Fa),up=["x","y","z","w"],M0=qo(4),zh=e=>e===0?"":`${e}u + `,MI=e=>e==="sg32"?et.map(t=>`  l${t} = l${t} + subgroupShuffleXor(l${t}, 8u);
  l${t} = l${t} + subgroupShuffleXor(l${t}, 4u);
  l${t} = l${t} + subgroupShuffleXor(l${t}, 2u);
  l${t} = l${t} + subgroupShuffleXor(l${t}, 1u);`).join(`
`):`${et.map(t=>`  red[(ty * ${Fa}u + ${t}u) * ${Ut}u + tx] = l${t};`).join(`
`)}
  workgroupBarrier();
${et.map(t=>`  {
    let b = (ty * ${Fa}u + ${t}u) * ${Ut}u;
    // The butterfly pairing of the sg32 form, spelled out: a_i = l_i + l_{i+8}, b_i = a_i + a_{i+4},
    // c_i = b_i + b_{i+2}, l = c_0 + c_1 (MUST: the same pairing, or the two forms diverge in bits)
    let a0 = red[b] + red[b + 8u];   let a1 = red[b + 1u] + red[b + 9u];
    let a2 = red[b + 2u] + red[b + 10u]; let a3 = red[b + 3u] + red[b + 11u];
    let a4 = red[b + 4u] + red[b + 12u]; let a5 = red[b + 5u] + red[b + 13u];
    let a6 = red[b + 6u] + red[b + 14u]; let a7 = red[b + 7u] + red[b + 15u];
    let b0 = a0 + a4; let b1 = a1 + a5; let b2 = a2 + a6; let b3 = a3 + a7;
    let c0 = b0 + b2; let c1 = b1 + b3;
    l${t} = c0 + c1;
  }`).join(`
`)}`,LI=e=>e==="sg32"?et.map(t=>`    tm${t} = max(tm${t}, subgroupShuffleXor(tm${t}, 8u));
    tm${t} = max(tm${t}, subgroupShuffleXor(tm${t}, 4u));
    tm${t} = max(tm${t}, subgroupShuffleXor(tm${t}, 2u));
    tm${t} = max(tm${t}, subgroupShuffleXor(tm${t}, 1u));`).join(`
`):`${et.map(t=>`    red[(ty * ${Fa}u + ${t}u) * ${Ut}u + tx] = tm${t};`).join(`
`)}
    workgroupBarrier();
${et.map(t=>`    {
      let b = (ty * ${Fa}u + ${t}u) * ${Ut}u;
      var mx = red[b];
      for (var i = 1u; i < ${Ut}u; i = i + 1u) { mx = max(mx, red[b + i]); }
      tm${t} = mx;
    }`).join(`
`)}`,DI=e=>`      var vw${e} = 0u;
      { let base = v_bh + (d4 * ${Jn}u + ${e}u) * n4 + gw; ${qo(4).map(t=>`if (gw + ${4*t}u < n4) { vw${e} = vw${e} | (((vq[base + ${4*t}u] >> shift) & 0xffu) << ${8*t}u); }`).join(" ")} }`,q0=(e,t,n,r="bhsd",o="whole")=>{let a=r==="bshd",s=o==="padded",i=o==="tiled";GI(t);let d=L0(t),c=qh(t),l=D0(t),u=t/Jn,p=qo(t/II),f=qo(Zn*d/_r),m=qo(Pt*u/_r),g=n==="sg32";return`${g?`enable subgroups, subgroup_size_control;
diagnostic(off, subgroup_uniformity);
`:""}// karume attention_online (O = softmax((q\xB7scale)(k\xB7scale)\u1D40) \xB7 v with S never stored \u2014 ADR 0132; q / k per-token i8, v per-column i8, P\u0303 = round(127\xB7exp(S \u2212 m)) against the running max${e?"":" (emulated)"}, D = ${t}, 64 rows \xD7 64-key tiles, 256 threads, vec4 tiles, ${g?"subgroup shuffle":"workgroup memory"} reductions${s?", V\u1D40 rows of ceil(N/4) words":i?", V\u1D40 in the kernel's key order":""})
struct Dims {
  m: u32,
  n: u32,
  row_offset: u32,
  scale: f32,${a?`
  heads: u32,`:""}
}
@group(0) @binding(0) var<uniform> dims: Dims;
@group(0) @binding(1) var<storage, read> qq: array<vec4<u32>>;
@group(0) @binding(2) var<storage, read> kq: array<vec4<u32>>;
@group(0) @binding(3) var<storage, read> vq: array<${i?"vec4<u32>":"u32"}>;
@group(0) @binding(4) var<storage, read_write> o: array<vec4<f32>>;
@group(0) @binding(5) var<storage, read> qs: array<f32>;
@group(0) @binding(6) var<storage, read> ks: array<f32>;
@group(0) @binding(7) var<storage, read> vs: array<vec4<f32>>;
${jo(e)}
// q tile: 64 rows \xD7 ${d} vec4 words, padded to ${c} per row (loaded once per workgroup)
var<workgroup> qt: array<vec4<u32>, ${Mn*c}>;
// k tile: 64 keys \xD7 ${d} vec4 words, padded to ${c} per key
var<workgroup> kt: array<vec4<u32>, ${Zn*c}>;
// V\u1D40 tile: [pack 0..15][column quad 0..${u-1}], padded to ${l} per pack; word w of a column packs the keys {w, w+16, w+32, w+48}
var<workgroup> vt: array<vec4<u32>, ${Pt*l}>;
// P\u0303 tile, transposed: [word 0..15][row group 0..15] = that word of the rows ty\xB74..+3, padded to ${oc} per word
var<workgroup> pt: array<vec4<u32>, ${Pt*oc}>;
${n==="wg"?`var<workgroup> red: array<f32, ${Mn*Ut}>;`:""}
const INV_P: f32 = ${1/G0};
const NEG: f32 = ${NI};
@compute @workgroup_size(${_r})${g?" @subgroup_size(32)":""}
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_index) t: u32,
) {
  let bh = wid.y;
  let row0 = dims.row_offset + wid.x * ${Mn}u;
  // the 16 lanes of a row: ${g?"one half of a subgroup under the measured linear lane mapping":"reduced through workgroup memory"}
  let tx = t % ${Ut}u;
  let ty = t / ${Ut}u;
${i?`  // V\u1D40 columns hold whole key tiles (${Pt} words each), four columns interleaved: the vec4
  // at (d4, 16\xB7tile + pk) is word pk of the tile for the columns d4\xB74..+3 \u2014 the producer's layout
  let n4 = ((dims.n + ${Zn-1}u) / ${Zn}u) * ${Pt}u;`:s?`  // V\u1D40 rows hold ceil(N/4) words: the producer zero-pads the last one, and its keys from N on
  // score NEG, so their P\u0303 is 0 and the padding never weighs in
  let n4 = (dims.n + ${N-1}u) / ${N}u;`:`  let n4 = dims.n / ${N}u;`}
  // this head's offsets: q / k in vec4 words, V\u1D40 in words, the k scales in elements
  let q_bh = bh * dims.m * ${d}u;
  let k_bh = bh * dims.n * ${d}u;
  let v_bh = bh * ${i?t/Jn:t}u * n4;
  let ks_bh = bh * dims.n;
${et.map(h=>`  let qrow${h} = row0 + ty * ${Fa}u + ${h}u;
  // the half scale on the q side (the scale of a row beyond M is never used \u2014 clamp keeps the read in range)
  let qsc${h} = qs[bh * dims.m + min(qrow${h}, dims.m - 1u)] * dims.scale;`).join(`
`)}
  for (var w = t; w < ${Mn*d}u; w = w + ${_r}u) {
    let r = w / ${d}u;
    let pk = w % ${d}u;
    qt[r * ${c}u + pk] = select(vec4<u32>(0u), qq[q_bh + (row0 + r) * ${d}u + pk], row0 + r < dims.m);
  }
${et.map(h=>`  var m${h}: f32 = NEG;
  var l${h}: f32 = 0.0;`).join(`
`)}
${et.map(h=>p.map(b=>`  var o${h}_${b}: vec4<f32> = vec4<f32>(0.0);`).join(`
`)).join(`
`)}
${f.map(h=>`  var kr${h}: vec4<u32>;`).join(`
`)}
${m.map(h=>`  var vr${h}: vec4<u32>;`).join(`
`)}
  let tiles = (dims.n + ${Zn-1}u) / ${Zn}u;
  for (var tile = 0u; tile < tiles; tile = tile + 1u) {
    let key0 = tile * ${Zn}u;
    // every load of the tile into registers first, then every store (the loads overlap)
${f.map(h=>`    { let w = t + ${h*_r}u; let r = w / ${d}u; let pk = w % ${d}u; kr${h} = select(vec4<u32>(0u), kq[k_bh + (key0 + r) * ${d}u + pk], key0 + r < dims.n); }`).join(`
`)}
${m.map(h=>i?`    // V\u1D40 owner (pk, d4): one vec4 of the producer's key order (whole tiles, so no guard)
    { let w = t + ${h*_r}u; let pk = w % ${Pt}u; let d4 = w / ${Pt}u; vr${h} = vq[v_bh + d4 * n4 + tile * ${Pt}u + pk]; }`:`    // V\u1D40 owner (pk, d4): consecutive lanes take consecutive keys of the same four columns
    { let w = t + ${h*_r}u; let pk = w % ${Pt}u; let d4 = w / ${Pt}u; let kg = key0 + pk; let shift = (kg % ${N}u) * 8u; let gw = kg / ${N}u;
${qo(Jn).map(DI).join(`
`)}
      vr${h} = vec4<u32>(vw0, vw1, vw2, vw3); }`).join(`
`)}
${f.map(h=>`    { let w = t + ${h*_r}u; let r = w / ${d}u; let pk = w % ${d}u; kt[r * ${c}u + pk] = kr${h}; }`).join(`
`)}
${m.map(h=>`    { let w = t + ${h*_r}u; let pk = w % ${Pt}u; let d4 = w / ${Pt}u; vt[pk * ${l}u + d4] = vr${h}; }`).join(`
`)}
    workgroupBarrier();
    // ---- scores: my 4 rows \xD7 the keys {tx, tx+16, tx+32, tx+48} ----
${et.map(h=>`    var acc${h}: vec4<i32> = vec4<i32>(0);`).join(`
`)}
    for (var p4 = 0u; p4 < ${d}u; p4 = p4 + 1u) {
${et.map(h=>`      let qv${h} = qt[(ty * ${Fa}u + ${h}u) * ${c}u + p4];`).join(`
`)}
${M0.map(h=>`      let kv${h} = kt[(tx + ${16*h}u) * ${c}u + p4];`).join(`
`)}
${et.map(h=>`      acc${h} = acc${h} + vec4<i32>(${M0.map(b=>up.map(k=>`idot(qv${h}.${k}, kv${b}.${k})`).join(" + ")).join(", ")});`).join(`
`)}
    }
    let kidx = key0 + tx;
    let kok = vec4<bool>(kidx < dims.n, kidx + 16u < dims.n, kidx + 32u < dims.n, kidx + 48u < dims.n);
    let ksc = vec4<f32>(
      ks[ks_bh + min(kidx, dims.n - 1u)],
      ks[ks_bh + min(kidx + 16u, dims.n - 1u)],
      ks[ks_bh + min(kidx + 32u, dims.n - 1u)],
      ks[ks_bh + min(kidx + 48u, dims.n - 1u)],
    ) * dims.scale;
${et.map(h=>`    // MUST: fold (qs\xB7scale)\xB7(ks\xB7scale) into one f32 first (the dequant order of \u2460QK)
    let sv${h} = select(vec4<f32>(NEG), vec4<f32>(acc${h}) * (qsc${h} * ksc), kok);
    var tm${h} = max(max(sv${h}.x, sv${h}.y), max(sv${h}.z, sv${h}.w));`).join(`
`)}
${LI(n)}
${et.map(h=>`    let mn${h} = max(m${h}, tm${h});
    let alpha${h} = exp(m${h} - mn${h});
    m${h} = mn${h};
    l${h} = l${h} * alpha${h};
${p.map(b=>`    o${h}_${b} = o${h}_${b} * alpha${h};`).join(`
`)}
    // MUST: exp per component (vector transcendentals are implementation-dependent)
    let pe${h} = vec4<f32>(${up.map(b=>`exp(sv${h}.${b} - mn${h})`).join(", ")});
    l${h} = l${h} + pe${h}.x + pe${h}.y + pe${h}.z + pe${h}.w;
    let pq${h} = pack4xI8(vec4<i32>(round(pe${h} * ${G0}.0)));`).join(`
`)}
    pt[tx * ${oc}u + ty] = vec4<u32>(${et.map(h=>`pq${h}`).join(", ")});
    workgroupBarrier();
    // ---- PV: my 4 rows \xD7 the columns {64\xB7g + 4\xB7tx + c}, one column group at a time ----
${p.map(h=>`    {
${et.map(b=>`      var p${b}_${h}: vec4<i32> = vec4<i32>(0);`).join(`
`)}
      for (var p4 = 0u; p4 < ${Pt/Jn}u; p4 = p4 + 1u) {
${qo(Jn).map(b=>`        {
          let pw = pt[(p4 * ${Jn}u + ${b}u) * ${oc}u + ty];
          let vv = vt[(p4 * ${Jn}u + ${b}u) * ${l}u + ${zh(h*Ut)}tx];
${et.map(k=>`          p${k}_${h} = p${k}_${h} + vec4<i32>(${up.map(x=>`idot(pw.${up[k]}, vv.${x})`).join(", ")});`).join(`
`)}
        }`).join(`
`)}
      }
${et.map(b=>`      o${b}_${h} = o${b}_${h} + vec4<f32>(p${b}_${h});`).join(`
`)}
    }`).join(`
`)}
    workgroupBarrier(); // the next tile overwrites kt / vt / pt
  }
${MI(n)}
${p.map(h=>`  let vs${h} = vs[bh * ${u}u + ${zh(h*Ut)}tx];`).join(`
`)}
${a?`  // Token-major O: row qrow of batch b, head h sits at ((b\xB7M + qrow)\xB7H + h)\xB7D
  let ob_b = bh / dims.heads;
  let ob_h = bh % dims.heads;
`:""}${et.map(h=>`  if (qrow${h} < dims.m) {
    // MUST: 1/127 by multiplication; O \xB7 vs[d] first, then the row factor
    let f${h} = INV_P / l${h};
    let ob${h} = ${a?`((ob_b * dims.m + qrow${h}) * dims.heads + ob_h)`:`(bh * dims.m + qrow${h})`} * ${u}u;
${p.map(b=>`    o[ob${h} + ${zh(b*Ut)}tx] = (o${h}_${b} * vs${b}) * f${h};`).join(`
`)}
  }`).join(`
`)}
}
`};var js=(e,t)=>({subgroups:e.features.has("subgroups")&&e.features.has("subgroup-size-control")&&e.wgslLanguageFeatures.has("subgroup_id")&&e.subgroupLanesLinear,maxComputeWorkgroupStorageSize:e.limits.maxComputeWorkgroupStorageSize,...t.attentionOnline===void 0?{}:{onlineKeyWords:t.attentionOnline.keyWords}}),FI=(e,t)=>{let n=r=>pp(e,r)<=t.maxComputeWorkgroupStorageSize;return t.subgroups&&n("sg32")?"sg32":n("wg")?"wg":void 0},zs=(e,t,n,r)=>{let o=e.attentionCompute==="a8",a=e.attentionScoreStorage==="none"&&o,s=a&&ac(t,n),i=s?FI(t,r):void 0;if(i!==void 0){let c=r.onlineKeyWords??Wa(n);return{route:{qk:"i8a8",pv:"i8a8",score:"none",online:i,keyWords:c}}}let d={qk:o&&rp(t)?"i8a8":"dense",pv:o&&op(n)?"i8a8":"dense",score:e.attentionScoreStorage==="f16"&&eu(t,n)?"f16":"f32"};return a?{route:d,onlineFallback:s?"device":"shape"}:{route:d}},Ko=(e,t,n,r)=>zs(e,t,n,r).route,K0="attention-online-fallback",fp=(e,t,n)=>{let r=pp(e,"sg32"),o=t.maxComputeWorkgroupStorageSize;return`@karume/runtime: this device holds neither form of the online attention (attentionScoreStorage "none") at head depth ${e}, so
  that attention runs the three dispatches of attentionCompute "a8", with S stored in f32.
  The subgroup form needs ${r} B of workgroup storage${t.subgroups?"":" and usable 32-lane subgroups, which this device does not have"}, the workgroup-memory form ${pp(e,"wg")} B; the device grants ${o} B.
The numbers are those of the three-dispatch a8 attention, not the online kernel's, and S takes memory again.
`+(!n&&!t.subgroups&&r<=o?`To run the online kernel, acquire the device with acquireGpu({ subgroups: "available" }) on an adapter that has subgroups.
`:"")+"To choose the three dispatches yourself, and drop this warning, set attentionScoreStorage to 'f32'."},qs={subgroups:!1,maxComputeWorkgroupStorageSize:0};var er=256,Kh=`layer_norm:v1:f32:lastdim:wg${er}`,Vh=`    let base = row * dim;

    // \u2460 sum \u2192 mean
    var acc = 0.0;
    var i = lid;
    while (i < dim) {
      acc = acc + x[base + i];
      i = i + ${er}u;
    }
    scratch[lid] = acc;
    workgroupBarrier();
    var stride = ${er/2}u;
    while (stride > 0u) {
      if (lid < stride) {
        scratch[lid] = scratch[lid] + scratch[lid + stride];
      }
      workgroupBarrier();
      stride = stride / 2u;
    }
    let mean = scratch[0u] * scale;
    // make every read of scratch finish before \u2461 overwrites it
    workgroupBarrier();

    // \u2461 sum of squared deviations \u2192 population variance (correction = 0)
    var sq = 0.0;
    var j = lid;
    while (j < dim) {
      let d = x[base + j] - mean;
      sq = sq + d * d;
      j = j + ${er}u;
    }
    scratch[lid] = sq;
    workgroupBarrier();
    var stride2 = ${er/2}u;
    while (stride2 > 0u) {
      if (lid < stride2) {
        scratch[lid] = scratch[lid] + scratch[lid + stride2];
      }
      workgroupBarrier();
      stride2 = stride2 / 2u;
    }
    let inv = 1.0 / sqrt(scratch[0u] * scale + params.eps);
    // make every read of scratch[0] finish before the next row overwrites scratch[lid]
    workgroupBarrier();`,Hh="(x[base + o] - mean) * inv * weight[o] + bias[o]",V0=`// karume layer_norm (last dim, affine, f32, 2 passes / population variance)
struct Params {
  rows: u32,
  dim: u32,
  eps: f32,
}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> x: array<f32>;
@group(0) @binding(2) var<storage, read> weight: array<f32>;
@group(0) @binding(3) var<storage, read> bias: array<f32>;
@group(0) @binding(4) var<storage, read_write> out: array<f32>;

var<workgroup> scratch: array<f32, ${er}>;

@compute @workgroup_size(${er})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid3: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let lid = lid3.x;
  let dim = params.dim;
  let scale = 1.0 / f32(dim);
  var row = wid.x;
  while (row < params.rows) {
${Vh}

    var o = lid;
    while (o < dim) {
      out[base + o] = ${Hh};
      o = o + ${er}u;
    }
    row = row + nwg.x;
  }
}
`,Ks=(e,t,n)=>{if(E("layer_norm params",{rows:e,dim:t}),Re("layer_norm params",{dim:t},er),t<1)throw new $(`layer_norm params: dim must be a positive integer (${t})`);let r=Go(n);if(r!==void 0)throw new $(`layer_norm params: eps must be a finite positive f32 value that rounds to a normal number (at least 2^-126) (${n}, ${r})`);let o=new Uint32Array(4);return o[0]=e,o[1]=t,new Float32Array(o.buffer)[2]=n,o};var Vo=er,H0=`adaln_norm:v1:lastdim:f32:wg${Vo}`,Y0=`adaln_norm:v1:lastdim:token:f32:wg${Vo}`,WI={broadcast:{title:"layer_norm -> 1 + scale -> mul -> add, f32, staged modulation",bindings:["@group(0) @binding(4) var<storage, read> scale_vec: array<f32>;","@group(0) @binding(5) var<storage, read> one: array<f32>;","@group(0) @binding(6) var<storage, read> shift: array<f32>;"].join(`
`),select:"",scale:"scale_vec[o]",shift:"shift[o]"},token:{title:"layer_norm -> 1 + scale -> mul -> add, f32, staged modulation, per-token where",bindings:["@group(0) @binding(4) var<storage, read> mask: array<u32>;","@group(0) @binding(5) var<storage, read> modulation_table: array<f32>;","@group(0) @binding(6) var<storage, read> one: array<f32>;"].join(`
`),select:["","    // where(mask, condition, generation) for this token: row 0 / 1 of the scale half of the","    // packed table, and the same row of the shift half","    let scale_base = select(dim, 0u, mask[row] != 0u);","    let shift_base = scale_base + 2u * dim;",""].join(`
`),scale:"modulation_table[scale_base + o]",shift:"modulation_table[shift_base + o]"}},Yh=e=>{let t=WI[e];return`// karume adaLN (${t.title})
struct Params {
  rows: u32,
  dim: u32,
  eps: f32,
}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> x: array<f32>;
@group(0) @binding(2) var<storage, read> weight: array<f32>;
@group(0) @binding(3) var<storage, read> bias: array<f32>;
${t.bindings}
@group(0) @binding(7) var<storage, read_write> out: array<f32>;

var<workgroup> scratch: array<f32, ${Vo}>;
var<workgroup> staged: array<u32, ${Vo}>;

@compute @workgroup_size(${Vo})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid3: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let lid = lid3.x;
  let dim = params.dim;
  let scale = 1.0 / f32(dim);
  // NOTE: the ceiling is not written as (dim + 255) / 256 \u2014 it overflows at dim = u32::MAX.
  let blocks = dim / ${Vo}u +
    select(0u, 1u, dim % ${Vo}u != 0u);
  var row = wid.x;
  while (row < params.rows) {
${Vh}
${t.select}
    var block = 0u;
    while (block < blocks) {
      let o = block * ${Vo}u + lid;
      // \u2462 materialize the modulation factor 1 + scale (where the add node writes to storage in the
      // plain sequence)
      if (o < dim) {
        staged[lid] = bitcast<u32>(${t.scale} + one[0u]);
      }
      workgroupBarrier();
      // \u2463 normalisation (the same expression as the plain layer_norm) \u2192 multiply. Rounded at the
      // same point as the plain mul.
      if (o < dim) {
        let modulation = bitcast<f32>(staged[lid]);
        staged[lid] = bitcast<u32>((${Hh}) * modulation);
      }
      workgroupBarrier();
      // \u2464 add shift (the plain add node)
      if (o < dim) {
        out[base + o] = bitcast<f32>(staged[lid]) + ${t.shift};
      }
      workgroupBarrier();
      block = block + 1u;
    }
    row = row + nwg.x;
  }
}
`},Q0=Yh("broadcast"),sc=256,X0=`adaln_modulation_pack:v1:u32:wg${sc}`,Z0=["// karume adaLN modulation pack (4 vectors -> one table, raw u32 copy, full-write)","struct Params {","  dim: u32,","  reserved0: u32,","  reserved1: u32,","  reserved2: u32,","}","@group(0) @binding(0) var<uniform> params: Params;","@group(0) @binding(1) var<storage, read> scale_condition: array<u32>;","@group(0) @binding(2) var<storage, read> scale_generation: array<u32>;","@group(0) @binding(3) var<storage, read> shift_condition: array<u32>;","@group(0) @binding(4) var<storage, read> shift_generation: array<u32>;","@group(0) @binding(5) var<storage, read_write> modulation_table: array<u32>;","",`@compute @workgroup_size(${sc})`,"fn main(","  @builtin(global_invocation_id) gid: vec3<u32>,","  @builtin(num_workgroups) nwg: vec3<u32>,",") {","  let dim = params.dim;",`  let stride = nwg.x * ${sc}u;`,"  var o = gid.x;","  while (o < dim) {","    modulation_table[o] = scale_condition[o];","    modulation_table[dim + o] = scale_generation[o];","    modulation_table[2u * dim + o] = shift_condition[o];","    modulation_table[3u * dim + o] = shift_generation[o];","    o = o + stride;","  }","}",""].join(`
`),J0=e=>{if(E("adaln modulation pack params",{dim:e,"4 \xD7 dim":4*e}),e<1)throw new $(`adaln modulation pack params: dim must be a positive integer (${e})`);return new Uint32Array([e,0,0,0])};var Qh=e=>[e.q,e.k,e.v,e.o].filter(Boolean).length;var Xh=e=>Object.freeze({useCounts:e.useCounts,outputNames:e.outputNames,limits:Object.freeze({maxStorageBufferBindingSize:e.limits.maxStorageBufferBindingSize,maxComputeWorkgroupsPerDimension:e.limits.maxComputeWorkgroupsPerDimension})}),T=(e,t)=>e.length===t.length&&e.every((n,r)=>n===t[r]),mp=e=>e.every(t=>Ed(t.contract)===1),gp=e=>e.some(t=>Object.keys(t.node.states).length>0),$e=e=>e.every(t=>t.outputs.every(n=>n.dtype==="f32")&&t.inputDtypes.every(n=>n==="f32")),ic=e=>e.node.op===mt&&e.inputDtypes.length===3&&e.inputDtypes[0]==="bool"&&e.inputDtypes[1]==="f32"&&e.inputDtypes[2]==="f32"&&e.outputs.every(t=>t.dtype==="f32"),Jr=(e,t)=>e.slice(0,-1).every(n=>n.outputs.every(r=>(t.useCounts.get(r.name)??0)===1&&!t.outputNames.has(r.name))),UI=(e,t)=>{let n=new Map;for(let r of e)for(let o of r.node.ins)n.set(o,(n.get(o)??0)+1);return e.slice(0,-1).every(r=>r.outputs.every(o=>{let a=t.useCounts.get(o.name)??0;return a>0&&a===n.get(o.name)&&!t.outputNames.has(o.name)}))},ex=e=>{let t=new Set(e.slice(0,-1).flatMap(n=>n.outputs.map(r=>r.name)));return e.flatMap(n=>n.node.ins.filter(r=>!t.has(r)))},tx=(e,t)=>{if(t.length===0)return!0;let n=new Set(e.flatMap(r=>r.outputs.map(o=>o.name)));return t.every(r=>r.node.ins.every(o=>!n.has(o)))},jI=(e,t)=>{if(t.length===0)return!0;let n=new Set(t.flatMap(r=>r.outputs.map(o=>o.name)));return e.every(r=>r.node.ins.every(o=>!n.has(o)))},zI=(e,t,n)=>{t.forEach((r,o)=>{if(!Number.isSafeInteger(r.byteLength)||r.byteLength<1||!Number.isSafeInteger(r.allocBefore)||!Number.isSafeInteger(r.releaseAfter)||r.allocBefore<0||r.releaseAfter<r.allocBefore||r.releaseAfter>=n)throw new w(`fusion rule '${e}': temporary ${o} has a declared lifetime [${r.allocBefore}, ${r.releaseAfter}] that does not close within the ${n} dispatches (${r.byteLength}B)`)})},nx=Symbol("karume.fusionRule"),hp=e=>{if(typeof e!="object"||e===null)return;let t=Object.getOwnPropertyDescriptor(e,nx)?.value;return t==="built-in"||t==="external"?t:void 0},qI=/^([a-z][a-z0-9_]*)\/[a-z][a-z0-9_]*$/,KI=e=>typeof e=="string"?qI.exec(e)?.[1]:void 0,Ho=e=>KI(e)!==void 0,rx=e=>hp(e)==="external",VI={bind:!0,temp:!0,weightScale:!0,output:!0},HI={E:!0,C:!0,R:!0,Q:!0},YI=e=>{let t=e.heads;if(!Array.isArray(t)||t.length===0||!t.every(o=>typeof o=="string"&&o.length>0))throw new w(`fusion rule '${String(e.name)}': heads must be a non-empty array of op names, got ${Array.isArray(t)?`[${t.map(_e).join(", ")}]`:_e(t)}`);for(let o of["match","build"])if(typeof e[o]!="function")throw new w(`fusion rule '${String(e.name)}': ${o} must be a function, got ${_e(e[o])}`);let n=e.contract;if(typeof n!="string"||!Object.hasOwn(HI,n))throw new w(`fusion rule '${String(e.name)}': contract must be "E", "C", "R" or "Q", got ${String(n)}`);let r=e.internals;if(r!=="private"&&r!=="stayInChain")throw new w(`fusion rule '${String(e.name)}': internals must be "private" or "stayInChain", got ${String(r)}`)},QI=(e,t,n,r)=>{let o=r.window.every((s,i)=>s===t[n+i]);if(r.window.length===0||r.chain.length===0||!o)throw new w(`fusion rule '${e}': the window of ${r.window.length} nodes (chain ${r.chain.length}) is not the run of nodes that starts at node ${n} (an external rule's window starts where it was tried, holds every node it covers, and folds at least one)`);let a=r.chain.map(s=>r.window.indexOf(s));if(!a.every((s,i)=>s>(i===0?-1:a[i-1])))throw new w(`fusion rule '${e}': the folded chain does not follow the window's node order (its nodes sit at window positions ${a.join(", ")})`);if(a[0]!==0)throw new w(`fusion rule '${e}': the folded chain starts at window position ${a[0]}, not at the node it was tried at (an external chain starts at its window's first node, the node whose op is one of its heads)`)},XI=(e,t,n,r)=>{let o=new Set(ex(n)),a=r.binds.filter((u,p)=>!o.has(u)||r.binds.indexOf(u)!==p);if(a.length>0)throw new w(`fusion rule '${e}': bind(s) '${a.join("', '")}' are not distinct external inputs of the folded chain (its inputs are ${[...o].map(u=>`'${u}'`).join(", ")})`);let s=n[n.length-1].outputs[0];if(r.outputName!==s.name||!T(r.outputShape,s.shape))throw new w(`fusion rule '${e}': the declared output '${r.outputName}' [${r.outputShape.join(",")}] is not the folded chain's last value '${s.name}' [${s.shape.join(",")}]`);if(r.dispatches.length===0)throw new w(`fusion rule '${e}': the step declares no dispatch`);if(!r.dispatches.some(u=>u.operands===void 0||u.operands.some(p=>p.kind==="output")))throw new w(`fusion rule '${e}': no dispatch binds the step's output '${r.outputName}' (its buffer would never be written, and its consumers would read stale data)`);for(let[u,p]of r.dispatches.entries()){let f=(p.operands??[]).find(m=>!Object.hasOwn(VI,m.kind));if(f!==void 0)throw new w(`fusion rule '${e}': dispatch ${u} ('${String(p.key)}') has an operand of kind '${String(f.kind)}' (the kinds are "bind", "temp" and "output")`)}let d=r.dispatches.findIndex(u=>u.operands?.some(p=>p.kind==="weightScale")===!0);if(d>=0)throw new w(`fusion rule '${e}': dispatch ${d} ('${String(r.dispatches[d].key)}') binds a weightScale operand (an external step binds f32 values only: its inputs, its output and its temporaries)`);let c=`ext:${t}:`,l=r.dispatches.map(u=>u.key).filter(u=>typeof u!="string"||!u.startsWith(c));if(l.length>0)throw new w(`fusion rule '${e}': dispatch key(s) '${l.map(String).join("', '")}' do not start with '${c}' (an external rule's pipeline keys live in its own namespace)`)},ZI=(e,t,n,r,o,a)=>{if(a===void 0||t!==void 0&&(QI(e.name,n,r,a),!$e(a.chain)||a.chain[a.chain.length-1].outputs.some(u=>L(u.shape)===0))||!(e.internals==="private"?Jr(a.chain,o):UI(a.chain,o))||!mp(a.window)||gp(a.window))return;let i=new Set(a.chain),d=a.window.filter(u=>!i.has(u));if(d.length+a.chain.length!==a.window.length)throw new w(`fusion rule '${e.name}': the folded chain of ${a.chain.length} nodes is not a subsequence of the window of ${a.window.length} nodes`);if(!tx(a.chain,d))return;let c=a.others==="deferred";if(c&&!jI(a.chain,d))return;let l=Reflect.apply(e.build,void 0,[a]);if(zI(e.name,l.temps,l.dispatches.length),t!==void 0){XI(e.name,t,a.chain,l);let u=o.weightsNotF32;if(u!==void 0&&l.binds.some(p=>u.has(p)))return}return{passthrough:c?[]:d,deferred:c?d:[],advance:a.window.length,step:{kind:"fused",rule:e.name,ins:ex(a.chain),nodeCount:a.chain.length,...l}}},JI=e=>{let t=e;if(typeof t!="object"||t===null)throw new w(`fusion rule definition: expected an object, got ${t===null?"null":_e(t)}`);let{name:n,heads:r,contract:o,internals:a,match:s,build:i}=e;return YI({name:n,heads:r,contract:o,internals:a,match:s,build:i}),Object.freeze({name:n,heads:Object.freeze([...r]),contract:o,internals:a,match:s,build:i})},Vs=(e,t,n)=>{if(n instanceof w&&n.message.startsWith(`fusion rule '${e}'`))return n;let r=n instanceof Error?`${n.name}: ${n.message}`:_e(n);return new w(`fusion rule '${e}': ${t} threw ${r}`,{cause:n})},eN=(e,t,n)=>{let r=(s,i,d)=>ZI(e,t,s,i,d,n(s,i,d)),o={name:e.name,heads:e.heads,contract:e.contract,apply:t===void 0?r:(s,i,d)=>{try{return r(s,i,d)}catch(c){throw Vs(e.name,"its match or build, or the runtime reading what they returned,",c)}}};return Object.defineProperty(o,nx,{value:t===void 0?"built-in":"external"}),Object.freeze(o)},De=e=>{let t=JI(e);return eN(t,void 0,t.match)};var ox=(e,t)=>[...e.slice(0,-1).map(()=>1),t],tN=(e,t)=>{let n=e[t],r=e[t+1],o=e[t+2],a=e[t+3],s=e[t+4],i=e[t+5];if(n?.node.op!==Ur||r===void 0||o?.node.op!=="add"||a?.node.op!=="mul"||s===void 0||i?.node.op!=="add"||!ic(r)||!ic(s)||!$e([n,o,a,i]))return;let d=[n,r,o,a,s,i],c=r.node.ins[0];if(s.node.ins[0]!==c||o.node.ins[0]!==r.outputs[0].name||a.node.ins[0]!==n.outputs[0].name||a.node.ins[1]!==o.outputs[0].name||i.node.ins[0]!==a.outputs[0].name||i.node.ins[1]!==s.outputs[0].name)return;let l=n.inputShapes[0];if(l.length<2||l.some(k=>k<1))return;let u=l[l.length-1],p=L(l.slice(0,-1)),f=[u],m=ox(l,u),g=[...l.slice(0,-1),1],y=k=>T(k.inputShapes[0],g)&&T(k.inputShapes[1],m)&&T(k.inputShapes[2],m)&&T(k.outputs[0].shape,l);if(!T(n.outputs[0].shape,l)||!T(n.inputShapes[1],f)||!T(n.inputShapes[2],f)||!y(r)||!y(s)||!T(o.inputShapes[0],l)||!T(o.inputShapes[1],[1])||!T(o.outputs[0].shape,l)||!T(a.inputShapes[0],l)||!T(a.inputShapes[1],l)||!T(a.outputs[0].shape,l)||!T(i.inputShapes[0],l)||!T(i.inputShapes[1],l)||!T(i.outputs[0].shape,l))return;let h=[n.node.ins[0],n.node.ins[1],n.node.ins[2],c,r.node.ins[1],r.node.ins[2],o.node.ins[1],s.node.ins[1],s.node.ins[2]];if(new Set(h).size!==h.length)return;let{eps:b}=Lo(n.node.attrs,`fusion adaln ${n.node.op}`);return{window:e.slice(t,t+d.length),chain:d,binds:h,outputName:i.outputs[0].name,outputShape:i.outputs[0].shape,rows:p,dim:u,eps:b,modulation:"token"}},nN=e=>({temps:[{byteLength:4*e.dim*4,allocBefore:0,releaseAfter:1}],dispatches:[{key:X0,wgsl:()=>Z0,params:J0(e.dim),operands:[{kind:"bind",index:4},{kind:"bind",index:5},{kind:"bind",index:7},{kind:"bind",index:8},{kind:"temp",id:0}],workgroups:{kind:"gridStride",items:e.dim,size:sc}},{key:Y0,wgsl:()=>Yh("token"),params:Ks(e.rows,e.dim,e.eps),operands:[{kind:"bind",index:0},{kind:"bind",index:1},{kind:"bind",index:2},{kind:"bind",index:3},{kind:"temp",id:0},{kind:"bind",index:6},{kind:"output"}],workgroups:{kind:"gridStride",items:e.rows,size:1}}]}),ax=De({name:"adaln",heads:[Ur],contract:"E",internals:"private",match:(e,t)=>{let n=e[t];if(n?.node.op!==Ur)return;if(e[t+1]?.node.op===mt)return tN(e,t);let r=t+1;for(;e[r]?.node.op==="reshape";)r+=1;let o=r-t-1;if(o<2||o>3)return;let a=e[r],s=e[r+1],i=e[r+2];if(a===void 0||s===void 0||i===void 0||a.node.op!=="add"||s.node.op!=="mul"||i.node.op!=="add")return;let d=[n,a,s,i];if(!$e(d)||s.node.ins[0]!==n.outputs[0].name||s.node.ins[1]!==a.outputs[0].name||i.node.ins[0]!==s.outputs[0].name)return;let c=n.inputShapes[0];if(c.length<2||c.some(y=>y<1))return;let l=c[c.length-1],u=L(c.slice(0,-1)),p=[l],f=ox(c,l);if(!T(n.outputs[0].shape,c)||!T(n.inputShapes[1],p)||!T(n.inputShapes[2],p)||!T(a.inputShapes[0],f)||!T(a.inputShapes[1],[1])||!T(a.outputs[0].shape,f)||!T(s.inputShapes[0],c)||!T(s.inputShapes[1],f)||!T(s.outputs[0].shape,c)||!T(i.inputShapes[0],c)||!T(i.inputShapes[1],f)||!T(i.outputs[0].shape,c))return;let m=[n.node.ins[0],n.node.ins[1],n.node.ins[2],a.node.ins[0],a.node.ins[1],i.node.ins[1]];if(new Set(m).size!==m.length)return;let{eps:g}=Lo(n.node.attrs,`fusion adaln ${n.node.op}`);return{window:e.slice(t,r+3),chain:d,binds:m,outputName:i.outputs[0].name,outputShape:i.outputs[0].shape,rows:u,dim:l,eps:g,modulation:"broadcast"}},build:e=>({binds:e.binds,outputName:e.outputName,outputShape:e.outputShape,...e.modulation==="token"?nN(e):{temps:[],dispatches:[{key:H0,wgsl:()=>Q0,params:Ks(e.rows,e.dim,e.eps),workgroups:{kind:"gridStride",items:e.rows,size:1}}]}})});var Ua=256,sx=`gated_residual:v1:token:f32:wg${Ua}`,ix=`// karume gated residual (residual + y * where(mask, gate_c, gate_g), f32, staged product)
struct Params {
  n: u32,
  dim: u32,
  reserved0: u32,
  reserved1: u32,
}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> mask: array<u32>;
@group(0) @binding(2) var<storage, read> gate_condition: array<f32>;
@group(0) @binding(3) var<storage, read> gate_generation: array<f32>;
@group(0) @binding(4) var<storage, read> y: array<f32>;
@group(0) @binding(5) var<storage, read> residual: array<f32>;
@group(0) @binding(6) var<storage, read_write> out: array<f32>;
var<workgroup> products: array<u32, ${Ua}>;

@compute @workgroup_size(${Ua})
fn main(
  @builtin(local_invocation_index) lid: u32,
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let stride = nwg.x * ${Ua}u;
  var base = wid.x * ${Ua}u;
  while (base < params.n) {
    let i = base + lid;
    if (i < params.n) {
      let row = i / params.dim;
      let o = i - row * params.dim;
      let gate = select(gate_generation[o], gate_condition[o], mask[row] != 0u);
      products[lid] = bitcast<u32>(y[i] * gate);
    }
    workgroupBarrier();
    if (i < params.n) {
      out[i] = residual[i] + bitcast<f32>(products[lid]);
    }
    workgroupBarrier();
    base = base + stride;
  }
}
`,dx=(e,t)=>{if(E("gated residual params",{n:e,dim:t}),t<1)throw new $(`gated residual params: dim must be at least 1 (${t})`);if(e%t!==0)throw new $(`gated residual params: n ${e} is not a whole number of rows of ${t}`);return new Uint32Array([e,t,0,0])};var cx=De({name:"gatedResidual",heads:[mt],contract:"E",internals:"private",match:(e,t)=>{let n=e[t];if(n?.node.op!==mt)return;let r=e[t+1],o=e[t+2];if(r?.node.op!=="mul"||o?.node.op!=="add"||!ic(n)||!$e([r,o]))return;let a=[n,r,o];if(r.node.ins[1]!==n.outputs[0].name||o.node.ins[1]!==r.outputs[0].name)return;let s=o.outputs[0].shape;if(s.length<2||s.some(u=>u<1))return;let i=s[s.length-1],d=[...s.slice(0,-1),1],c=[...s.slice(0,-1).map(()=>1),i];if(!T(n.inputShapes[0],d)||!T(n.inputShapes[1],c)||!T(n.inputShapes[2],c)||!T(n.outputs[0].shape,s)||!T(r.inputShapes[0],s)||!T(r.outputs[0].shape,s)||!T(o.inputShapes[0],s))return;let l=[n.node.ins[0],n.node.ins[1],n.node.ins[2],r.node.ins[0],o.node.ins[0]];if(new Set(l).size===l.length)return{window:e.slice(t,t+a.length),chain:a,binds:l,outputName:o.outputs[0].name,outputShape:o.outputs[0].shape,dim:i}},build:e=>{let t=L(e.outputShape);return{binds:e.binds,outputName:e.outputName,outputShape:e.outputShape,temps:[],dispatches:[{key:sx,wgsl:()=>ix,params:dx(t,e.dim),workgroups:{kind:"gridStride",items:t,size:Ua}}]}}});var dc=128,lx=e=>{if(e==="gelu-other"||e==="other-gelu")return e;throw new $(`gelu_mul_static_quantize codegen: invalid input order of mul (${e})`)},ux=e=>`gelu_mul_static_quantize:v1:${lx(e)}:f32:wg${dc}`,px=e=>{let t=lx(e),n=zd("gelu_tanh","v0"),r=t==="gelu-other"?Bh("mul","act","v1"):Bh("mul","v1","act");return`// karume gelu_tanh -> mul -> static_quantize (${t}, f32, SRQ v2, u32 out)
struct Params {
  n: u32,
  mask_act: u32,
  mask_mul: u32,
  reserved: u32,
  srq: array<vec4<u32>, 65>,
}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> gate: array<f32>;
@group(0) @binding(2) var<storage, read> other: array<f32>;
@group(0) @binding(3) var<storage, read_write> out: array<u32>;

${n.helpers.join(`

`)}

fn word(index: u32) -> u32 { return params.srq[index >> 2u][index & 3u]; }
${Mg}
@compute @workgroup_size(${dc})
fn main(@builtin(global_invocation_id) gid: vec3<u32>, @builtin(num_workgroups) nwg: vec3<u32>) {
  let stride = nwg.x * ${dc}u;
  var i = gid.x;
  while (i < params.n) {
    let v0 = gate[i];
    let v1 = other[i];
    // Rounding barriers: the two values the plain chain stores (masks are 0 at run time)
    let act = bitcast<f32>(bitcast<u32>(${n.value}) ^ params.mask_act);
    out[i] = quantize(bitcast<u32>(${r}) ^ params.mask_mul);
    i = i + stride;
  }
}
`},fx=(e,t)=>{E("gelu_mul_static_quantize params",{count:e});let n=new Uint32Array(264);return n[0]=e,n.set(Dr(e,t),4),n};var rN=256,oN=8,mx=De({name:"geluMulStaticQuantize",heads:["gelu_tanh"],contract:"E",internals:"private",match:(e,t,n)=>{let r=e[t],o=e[t+1],a=e[t+2];if(r?.node.op!=="gelu_tanh"||o?.node.op!=="mul"||a?.node.op!==Nn)return;let s=[r,o,a];if(!$e(s)||r.node.ins.length!==1||o.node.ins.length!==2||a.node.ins.length!==1)return;let i=r.outputs[0].name,d=o.node.ins[0]===i?"gelu-other":o.node.ins[1]===i?"other-gelu":void 0;if(d===void 0||a.node.ins[0]!==o.outputs[0].name)return;let c=d==="gelu-other"?1:0,l=r.node.ins[0],u=o.node.ins[c];if(u===l)return;let p=r.inputShapes[0],f=L(p.slice(0,-1));if(!(p[p.length-1]!==rN||f<1||f>oN)&&!(!T(r.outputs[0].shape,p)||o.inputShapes.some(m=>!T(m,p))||!T(o.outputs[0].shape,p)||!T(a.outputs[0].shape,p))&&!n.packedValues.has(a.outputs[0].name))return{window:s,chain:s,gate:l,other:u,order:d,outputName:a.outputs[0].name,outputShape:a.outputs[0].shape,count:L(p),scale:Yn(a.node.attrs,"gelu_tanh mul static_quantize fusion")}},build:e=>({binds:[e.gate,e.other],outputName:e.outputName,outputShape:e.outputShape,temps:[],dispatches:[{key:ux(e.order),wgsl:()=>px(e.order),params:fx(e.count,e.scale),workgroups:{kind:"gridStride",items:e.count,size:dc}}]})});var aN=e=>{if(e.packedX!==void 0&&e.integer!==void 0){let t=e.integer;return{key:Fu(t,!0),wgsl:()=>ju(t,!0),params:Uu(t,e.m,e.n,e.k,e.packedX,e.scale)}}return e.packedX!==void 0?{key:dv(e.storage,e.group,e.lanes),wgsl:()=>cv(e.storage,e.group,e.lanes),params:fv(e.storage,e.m,e.n,e.k,e.packedX,e.scale,e.group)}:{key:Wg(e.storage,e.group,e.lanes),wgsl:()=>ov(e.storage,e.group,e.lanes),params:Ug(e.storage,e.m,e.n,e.k,e.scale,e.group)}},gx=De({name:"linearStaticQuantize",heads:["linear"],contract:"E",internals:"private",match:(e,t,n)=>{if(n.linearGemvReduce!=="parallel"||n.linearCompute!=="f32")return;let r=e[t],o=e[t+1];if(r?.node.op!=="linear"||o?.node.op!=="static_quantize")return;let a=[r,o];if(!$e(a)||r.node.ins.length!==3||new Set(r.node.ins).size!==3||o.node.ins[0]!==r.outputs[0].name||!T(r.outputs[0].shape,o.outputs[0].shape))return;let s=n.weightLayouts?.get(r.node.ins[1]);if(s===void 0||s.storage!=="i2"&&s.storage!=="i4"&&s.storage!=="i8"||Qu(n.linearGemvPlanes,r,s.storage)!==void 0)return;let i=L(r.inputShapes[0].slice(0,-1)),[d,c]=r.inputShapes[1],l=s.storage==="i4"?s.groupSize:void 0,u=xa(n.linearGemv,s.storage,i,d,c,l);if(u===void 0)return;let p=n.packedValues.get(r.node.ins[0]),f=p===void 0?void 0:Yu(n.integerGemv,r,s.storage,l),m=[f===void 0?D(d,128/u,n.limits.maxComputeWorkgroupsPerDimension,"linear static_quantize N"):D(Wu(d,f),1,n.limits.maxComputeWorkgroupsPerDimension,"linear gemv integer static_quantize N"),D(i,1,n.limits.maxComputeWorkgroupsPerDimension,"linear static_quantize M"),1];return{window:a,chain:a,binds:r.node.ins,shape:o.outputs[0].shape,outputName:o.outputs[0].name,storage:s.storage,group:l,lanes:u,m:i,n:d,k:c,scale:Yn(o.node.attrs,"linear static_quantize fusion"),packedX:p,integer:f,workgroups:m}},build:e=>({binds:e.binds,outputName:e.outputName,outputShape:e.shape,temps:[],dispatches:[{...aN(e),operands:[{kind:"bind",index:0},{kind:"bind",index:1},{kind:"bind",index:2},{kind:"output"},{kind:"weightScale",index:1}],workgroups:{kind:"tiled",counts:e.workgroups}}]})});var Fe=256,sN=`rms_norm:v1:f32:lastdim:wg${Fe}`,yp=e=>`    // sum of squares (1 pass)
    var acc = 0.0;
    var i = lid;
    while (i < dim) {
      let v = x[base + i];
      acc = acc + v * v;
      i = i + ${e}u;
    }
    scratch[lid] = acc;
    workgroupBarrier();
    var stride = ${e/2}u;
    while (stride > 0u) {
      if (lid < stride) {
        scratch[lid] = scratch[lid] + scratch[lid + stride];
      }
      workgroupBarrier();
      stride = stride / 2u;
    }
    let inv = inverseSqrt(scratch[0u] * scale + params.eps);
    // make every read of scratch[0] finish before the next row overwrites scratch[lid]
    workgroupBarrier();
`,cc=(e,t={},n)=>{let r=`${t.x??`x[base + ${e}]`} * inv`,o=t.weight??`weight[${e}]`;return n===void 0?`${r} * ${o}`:`bitcast<f32>(bitcast<u32>(${r}) ^ ${n}) * ${o}`},hx=e=>`// karume rms_norm (last dim, weight only, f32, sum of squares in 1 pass)
struct Params {
  rows: u32,
  dim: u32,
  eps: f32,
}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> x: array<f32>;
@group(0) @binding(2) var<storage, read> weight: array<f32>;
@group(0) @binding(3) var<storage, read_write> out: array<f32>;

var<workgroup> scratch: array<f32, ${e}>;

@compute @workgroup_size(${e})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid3: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let lid = lid3.x;
  let dim = params.dim;
  let scale = 1.0 / f32(dim);
  var row = wid.x;
  while (row < params.rows) {
    let base = row * dim;

${yp(e)}
    var o = lid;
    while (o < dim) {
      out[base + o] = ${cc("o")};
      o = o + ${e}u;
    }
    row = row + nwg.x;
  }
}
`,iN=hx(Fe),yx="rms_norm:v1:f32:lastdim:wg128",bx=hx(128),wx=4096,Zh=e=>Number.isSafeInteger(e)&&e>=Fe&&e<=wx&&e%Fe===0?e/Fe:void 0,kx=(e,t)=>{let n=cc("o",{x:"xv[t]",weight:"wv[t]"},"params.rounding_mask"),r=t===void 0?`out[base + o] = ${n};`:t==="norm-residual"?`out[base + o] = bitcast<f32>(bitcast<u32>(${n}) ^ params.rounding_mask) + rv[t];`:`out[base + o] = rv[t] + bitcast<f32>(bitcast<u32>(${n}) ^ params.rounding_mask);`,o=s=>`for (var t = 0u; t < ${e}u; t = t + 1u) { ${s} }`,a=`t * ${Fe}u`;return`// karume rms_norm (last dim, weight only, f32, sum of squares in 1 pass; weight, x${t===void 0?"":", residual"} prefetched, ${e} elements per thread)
struct Params {
  rows: u32,
  dim: u32,
  eps: f32,
  rounding_mask: u32,
}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> x: array<f32>;
@group(0) @binding(2) var<storage, read> weight: array<f32>;
@group(0) @binding(${t===void 0?3:4}) var<storage, read_write> out: array<f32>;

var<workgroup> scratch: array<f32, ${Fe}>;

${t===void 0?"":`@group(0) @binding(3) var<storage, read> residual: array<f32>;
`}@compute @workgroup_size(${Fe})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid3: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let lid = lid3.x;
  let dim = params.dim;
  let scale = 1.0 / f32(dim);
  var wv: array<f32, ${e}>;
  ${o(`wv[t] = weight[lid + ${a}];`)}
  var row = wid.x;
  while (row < params.rows) {
    let base = row * dim;
    var xv: array<f32, ${e}>;
    ${o(`xv[t] = x[base + lid + ${a}];`)}${t===void 0?"":`
    var rv: array<f32, ${e}>;
    ${o(`rv[t] = residual[base + lid + ${a}];`)}`}

${yp(Fe)}
    for (var t = 0u; t < ${e}u; t = t + 1u) {
      let o = lid + ${a};
      ${r}
    }
    row = row + nwg.x;
  }
}
`},$x=(e,t)=>{let n=Zh(e);if(n===void 0)throw new $(`${t}: no prefetch form for a row of ${e} elements (a multiple of ${Fe} up to ${wx})`);return n},Jh=e=>{let t=Zh(e);return t===void 0?sN:`rms_norm:v3:f32:lastdim:wg${Fe}:trip${t}`},vx=e=>{let t=Zh(e);return t===void 0?iN:kx(t)},bp=(e,t)=>e>0&&e<=128?"workgroup128":t==="subgroup32"?"subgroup32":"workgroup256",Sx=(e,t)=>(_x(e),kx($x(t,"rms_norm_add"),e)),xx=(e,t)=>(_x(e),$x(t,"rms_norm_add"),`rms_norm_add:v3:${Jh(t)}:${e}:xor-round`),_x=e=>{if(e!=="norm-residual"&&e!=="residual-norm")throw new $(`rms_norm_add: unsupported addition order '${String(e)}'`)},wp=(e,t,n)=>{if(E("rms_norm params",{rows:e,dim:t}),Re("rms_norm params",{dim:t},Fe),t<1)throw new $(`rms_norm params: dim must be a positive integer (${t})`);let r=Go(n);if(r!==void 0)throw new $(`rms_norm params: eps must be a finite positive f32 value that rounds to a normal number (at least 2^-126) (${n}, ${r})`);let o=new Uint32Array(4);return o[0]=e,o[1]=t,new Float32Array(o.buffer)[2]=n,o};var kp=e=>(Ax(e),e===void 0?"rms_norm:v1:f32:lastdim:wg256:subgroup32":`rms_norm_add:v1:f32:lastdim:wg256:subgroup32:${e}:xor-round`),Ax=e=>{if(e!==void 0&&e!=="norm-residual"&&e!=="residual-norm")throw new $(`rms_norm subgroup32: unsupported addition order '${String(e)}'`)},$p=e=>{Ax(e);let t="bitcast<f32>(bitcast<u32>(x[base + o] * inv * weight[o]) ^ params.rounding_mask)",n=e===void 0?"x[base + o] * inv * weight[o]":e==="norm-residual"?`${t} + residual[base + o]`:`residual[base + o] + ${t}`;return`enable subgroups, subgroup_size_control;
struct Params {
  rows: u32,
  dim: u32,
  eps: f32,${e===void 0?"":`
  rounding_mask: u32,`}
}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> x: array<f32>;
@group(0) @binding(2) var<storage, read> weight: array<f32>;
@group(0) @binding(${e===void 0?3:4}) var<storage, read_write> out: array<f32>;
${e===void 0?"":"@group(0) @binding(3) var<storage, read> residual: array<f32>;"}
var<workgroup> scratch: array<f32, 8>;
@compute @workgroup_size(256) @subgroup_size(32)
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid3: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
  @builtin(subgroup_invocation_id) sub: u32,
  @builtin(subgroup_id) sg: u32,
  @builtin(num_subgroups) numsg: u32,
) {
  let lid = lid3.x;
  let dim = params.dim;
  let scale = 1.0 / f32(dim);
  var row = wid.x;
  while (row < params.rows) {
    let base = row * dim;
    var acc = 0.0;
    var i = lid;
    while (i < dim) {
      let v = x[base + i];
      acc = acc + v * v;
      i = i + 256u;
    }
    let subtotal = subgroupAdd(acc);
    if (subgroupElect()) { scratch[sg] = subtotal; }
    workgroupBarrier();
    // Do not assume a mapping between local_invocation_id and the position within a subgroup.
    // Every subgroup reads the 8 partial sums in the same order and hands the total to all lanes.
    var across = 0.0;
    if (sub < numsg) { across = scratch[sub]; }
    let sum = subgroupAdd(across);
    let inv = inverseSqrt(sum * scale + params.eps);
    // Finish reading before the next grid-stride row overwrites the shared partial sums.
    workgroupBarrier();
    var o = lid;
    while (o < dim) {
      out[base + o] = ${n};
      o = o + 256u;
    }
    row = row + nwg.x;
  }
}
`};var Rx=De({name:"rmsNormAdd",heads:["rms_norm"],contract:"E",internals:"private",match:(e,t,n)=>{let r=e[t],o=e[t+1];if(r?.node.op!=="rms_norm"||o?.node.op!=="add")return;let a=[r,o],s=r.outputs[0].shape;if(!$e(a)||s.some(c=>c<1)||![256,1536,2560,2816,3840].includes(s[s.length-1]))return;let i=o.node.ins.indexOf(r.outputs[0].name);if(i<0||!T(s,r.inputShapes[0])||o.inputShapes.some(c=>!T(c,s))||!T(s,o.outputs[0].shape))return;let d=[...r.node.ins,o.node.ins[1-i]];if(new Set(d).size===3)return{window:a,chain:a,binds:d,shape:s,outputName:o.outputs[0].name,eps:qr(r.node.attrs,"rms_norm fusion"),order:i===0?"norm-residual":"residual-norm",subgroup:n.rmsNormReduce==="subgroup32"}},build:e=>({binds:e.binds,outputName:e.outputName,outputShape:e.shape,temps:[],dispatches:[{key:e.subgroup?kp(e.order):xx(e.order,e.shape[e.shape.length-1]),wgsl:()=>e.subgroup?$p(e.order):Sx(e.order,e.shape[e.shape.length-1]),params:wp(L(e.shape.slice(0,-1)),e.shape[e.shape.length-1],e.eps),workgroups:{kind:"gridStride",items:L(e.shape.slice(0,-1)),size:1}}]})});var eo=256,Px=`rope:v1:half:f32:wg${eo}`,Ex=`rope:v1:half:bshd:f32:wg${eo}`,Ox=`rope:v1:pair:bshd:f32:wg${eo}`,dN={half:["x","cos_table","sin_table"],pair:["x","pairs","cos_table","sin_table"]},ey=e=>`      var rotated_bits: u32;
      if ((i & 1u) == 0u) {
        rotated_bits = bitcast<u32>(${e("+ 1u")}) ^ 0x80000000u;
      } else {
        rotated_bits = bitcast<u32>(${e("- 1u")});
      }`,ty=e=>`      let table_index = token * params.head_dim + d;
      let direct_bits = bitcast<u32>(${e} * cos_table[table_index]);
      let cross_bits = bitcast<u32>(bitcast<f32>(rotated_bits) * sin_table[table_index]);
      products[lid] = vec2<u32>(direct_bits, cross_bits);`,ny="bitcast<f32>(pair.x) + bitcast<f32>(pair.y)",cN={half:`      let row_base = i - d;
      var rotated_bits: u32;
      if (d < params.half_dim) {
        rotated_bits = bitcast<u32>(x[row_base + d + params.half_dim]) ^ 0x80000000u;
      } else {
        rotated_bits = bitcast<u32>(x[row_base + d - params.half_dim]);
      }`,pair:ey(e=>`pairs[i ${e}]`)},Bx=(e,t="half")=>{if(t==="pair"&&e!=="bshd")throw new $(`rope codegen: the pair rotation exists only for bshd (${e})`);let n=dN[t],r=[...n.map((o,a)=>`@group(0) @binding(${a+1}) var<storage, read> ${o}: array<f32>;`),`@group(0) @binding(${n.length+1}) var<storage, read_write> out: array<f32>;`].join(`
`);return`// karume RoPE (${t==="half"?"half split":"pair rotation"}, f32, full-write)
struct Params {
  n: u32,
  ${e==="bhsd"?"sequence":"heads"}: u32,
  head_dim: u32,
  half_dim: u32,
}
@group(0) @binding(0) var<uniform> params: Params;
${r}
var<workgroup> products: array<vec2<u32>, ${eo}>;

@compute @workgroup_size(${eo})
fn main(
  @builtin(local_invocation_index) lid: u32,
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let stride = nwg.x * ${eo}u;
  var base = wid.x * ${eo}u;
  while (base < params.n) {
    let i = base + lid;
    if (i < params.n) {
      let d = i % params.head_dim;
      let row = i / params.head_dim;
      let token = ${e==="bhsd"?"row % params.sequence":"row / params.heads"};
${cN[t]}
${ty("x[i]")}
    } else {
      products[lid] = vec2<u32>(0u);
    }
    workgroupBarrier();
    if (i < params.n) {
      let pair = products[lid];
      out[i] = ${ny};
    }
    workgroupBarrier();
    base = base + stride;
  }
}
`},Cx=(e,t,n,r="bhsd")=>{let o=r==="bhsd"?"sequence":"heads";if(E("rope params",{n:e,[o]:t,headDim:n}),t===0)throw new $(`rope params: ${o} must be at least 1`);if(n===0||n%2!==0)throw new $(`rope params: headDim must be a positive even number (${n})`);let a=t*n;if(E("rope params",{[`${o} \xD7 headDim`]:a}),e%a!==0)throw new $(`rope params: n ${e} is not a whole number of rows of ${o} ${t} \xD7 headDim ${n}`);return new Uint32Array([e,t,n,n/2])};var Tx=`rms_norm_rope:v1:pair:bshd:f32:wg${Fe}`,Ix=`// karume rms_norm \u2192 RoPE (pair rotation, token-major, f32, full-write) \u2014 the normalised row is never stored
struct Params {
  rows: u32,
  dim: u32,
  eps: f32,
  head_dim: u32,
}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> x: array<f32>;
@group(0) @binding(2) var<storage, read> weight: array<f32>;
@group(0) @binding(3) var<storage, read> cos_table: array<f32>;
@group(0) @binding(4) var<storage, read> sin_table: array<f32>;
@group(0) @binding(5) var<storage, read_write> out: array<f32>;

var<workgroup> scratch: array<f32, ${Fe}>;
var<workgroup> products: array<vec2<u32>, ${Fe}>;

@compute @workgroup_size(${Fe})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid3: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let lid = lid3.x;
  let dim = params.dim;
  let scale = 1.0 / f32(dim);
  var row = wid.x;
  while (row < params.rows) {
    let base = row * dim;

${yp(Fe)}
    // RoPE on the normalised row, ${Fe} elements per chunk (a workgroup-uniform loop: the
    // barriers below need every invocation). Every element of this row belongs to token \`row\`.
    let token = row;
    var chunk = 0u;
    while (chunk < dim) {
      let o = chunk + lid;
      let i = base + o;
      if (o < dim) {
        let d = o % params.head_dim;
${ey(e=>`(${cc(`o ${e}`)})`)}
${ty(`(${cc("o")})`)}
      } else {
        products[lid] = vec2<u32>(0u);
      }
      workgroupBarrier();
      if (o < dim) {
        let pair = products[lid];
        out[i] = ${ny};
      }
      workgroupBarrier();
      chunk = chunk + ${Fe}u;
    }
    row = row + nwg.x;
  }
}
`,Nx=(e,t,n,r)=>{if(E("rms_norm_rope params",{rows:e,dim:t,head_dim:r,size:e*t}),Re("rms_norm_rope params",{dim:t},Fe),r<2||r%2!==0||t%r!==0)throw new $(`rms_norm_rope params: head_dim (${r}) must be even and divide dim (${t})`);if(!Number.isFinite(n))throw new $(`rms_norm_rope params: eps must be finite (${n})`);let o=new Uint32Array(4);return o[0]=e,o[1]=t,new Float32Array(o.buffer,8,1)[0]=n,o[3]=r,o};var ry=(e,t,n)=>{let r=e[t],o=e[t+1],a=e[t+2],s=e[t+3],i=e[t+4],d=e[t+5],c=e[t+6],l=e[t+7];if(r?.node.op!=="slice"||o?.node.op!=="neg"||a?.node.op!=="slice"||s?.node.op!=="cat"||i?.node.op!=="reshape"||d?.node.op!=="mul"||c?.node.op!=="mul"||l?.node.op!=="add")return;let u=[r,o,a,s,i,d,c,l];if(!$e(u))return;let p=r.node.ins[0],f=d.node.ins[0];if(a.node.ins[0]!==p||o.node.ins[0]!==r.outputs[0].name||s.node.ins[0]!==o.outputs[0].name||s.node.ins[1]!==a.outputs[0].name||i.node.ins[0]!==s.outputs[0].name||c.node.ins[0]!==i.outputs[0].name||l.node.ins[0]!==d.outputs[0].name||l.node.ins[1]!==c.outputs[0].name)return;let m=d.inputShapes[0];if(m.length!==4||m[0]!==1)return;let[,g,y,h]=m;if(g<1||y<1||h<2||h%2!==0)return;let b=y*h/2,k=[1,g,b,2],x=[1,g,b,1],v=[1,g,1,h];if(!T(r.inputShapes[0],k)||!T(r.outputs[0].shape,x)||!T(o.outputs[0].shape,x)||!T(a.outputs[0].shape,x)||!T(s.outputs[0].shape,k)||!T(i.outputs[0].shape,m)||!T(d.inputShapes[1],v)||!T(c.inputShapes[1],v)||!T(d.outputs[0].shape,m)||!T(c.outputs[0].shape,m)||!T(l.outputs[0].shape,m))return;let S=Gn(r.node.attrs,"RoPE pair odd slice"),_=Gn(a.node.attrs,"RoPE pair even slice");if(S.dim!==3||S.start!==1||S.end!==2||_.dim!==3||_.start!==0||_.end!==1||Sr(s.node.attrs,"RoPE pair cat")!==3||!Jr(u,n))return;let A=[f,p,d.node.ins[1],c.node.ins[1]];if(new Set(A).size===A.length)return{window:e.slice(t,t+u.length),chain:u,binds:A,outputName:l.outputs[0].name,outputShape:l.outputs[0].shape,tableAxisSize:y,headDim:h,layout:"bshd",rotation:"pair"}},Gx=De({name:"rope",heads:["mul","slice"],contract:"E",internals:"private",match:(e,t,n)=>{let r=e[t],o=r?.node.op==="mul";if(!o&&r?.node.op!=="slice")return;if(!o&&e[t+1]?.node.op==="neg")return ry(e,t,n);let a=t+(o?1:0),s=e[a],i=e[a+1],d=e[a+2],c=e[a+3];if(s?.node.op!=="slice"||i?.node.op!=="slice"||d?.node.op!=="neg"||c?.node.op!=="cat")return;a+=4,e[a]?.node.op===No&&(a+=1);let l=o?r:e[a];o||(a+=1);let u=e[a],p=e[a+1];if(l?.node.op!=="mul"||u?.node.op!=="mul"||p?.node.op!=="add")return;let f=a+2,m=o?[l,s,i,d,c,u,p]:[s,i,d,c,l,u,p];if(!$e(m))return;let g=s.node.ins[0];if(i.node.ins[0]!==g||d.node.ins[0]!==i.outputs[0].name||c.node.ins[0]!==d.outputs[0].name||c.node.ins[1]!==s.outputs[0].name||l.node.ins[0]!==g||u.node.ins[0]!==c.outputs[0].name||p.node.ins[0]!==l.outputs[0].name||p.node.ins[1]!==u.outputs[0].name)return;let y=s.inputShapes[0];if(y.length!==4||y[0]!==1)return;let[,h,b,k]=y;if(h<1||b<1||k<2||k%2!==0)return;let x=M=>T(l.inputShapes[1],M)&&T(u.inputShapes[1],M),v=x([1,1,b,k])?"bhsd":x([1,h,1,k])?"bshd":void 0;if(v===void 0)return;let S=b,_=k/2,A=Gn(s.node.attrs,"RoPE first slice"),P=Gn(i.node.attrs,"RoPE second slice");if(A.dim!==3||A.start!==0||A.end!==_||P.dim!==3||P.start!==_||P.end!==k||Sr(c.node.attrs,"RoPE cat")!==3)return;let C=[1,h,b,_],G=[1,h,b,k];if(!(!T(s.outputs[0].shape,C)||!T(i.outputs[0].shape,C)||!T(d.outputs[0].shape,C)||!T(c.outputs[0].shape,G)||!T(l.outputs[0].shape,G)||!T(u.outputs[0].shape,G)||!T(p.outputs[0].shape,G)))return{window:e.slice(t,f),chain:m,binds:[g,l.node.ins[1],u.node.ins[1]],outputName:p.outputs[0].name,outputShape:p.outputs[0].shape,tableAxisSize:S,headDim:k,layout:v,rotation:"half"}},build:e=>{let t=L(e.outputShape);return{binds:e.binds,outputName:e.outputName,outputShape:e.outputShape,temps:[],dispatches:[{key:e.rotation==="pair"?Ox:e.layout==="bhsd"?Px:Ex,wgsl:()=>Bx(e.layout,e.rotation),params:Cx(t,e.tableAxisSize,e.headDim,e.layout),workgroups:{kind:"gridStride",items:t,size:eo}}]}}});var lN=new Set([jr,wr]),Mx=(e,t,n)=>{for(let r=t;r<e.length;r+=1){let o=e[r];if(o.node.ins.includes(n))return r;if(!lN.has(o.node.op))return}},Lx=De({name:"rmsNormRope",heads:[jr],contract:"E",internals:"stayInChain",match:(e,t,n)=>{let r=e[t];if(r?.node.op!==jr)return;let o=Mx(e,t+1,r.outputs[0].name),a=o===void 0?void 0:e[o];if(o===void 0||a?.node.op!==wr)return;let s=Mx(e,o+1,a.outputs[0].name),i=s===void 0?void 0:e[s];if(s===void 0||i?.node.op!==wr)return;let d=ry(e,s+1,n);if(d===void 0)return;let[c,l,u,p]=d.binds;if(c!==a.outputs[0].name||l!==i.outputs[0].name)return;let[,f,m,g]=d.outputShape,y=m*g,h=[1,f,y];if(!T(r.inputShapes[0],h)||!T(r.outputs[0].shape,h)||!T(a.outputs[0].shape,d.outputShape)||bp(y,n.rmsNormReduce)!=="workgroup256")return;let b=[r,a,i,...d.chain];if(!$e([r,a,i]))return;let k=[r.node.ins[0],r.node.ins[1],u,p];if(new Set(k).size!==k.length)return;let x=s+1+d.window.length;return{window:e.slice(t,x),chain:b,others:"deferred",binds:k,outputName:d.outputName,outputShape:d.outputShape,rows:f,dim:y,eps:qr(r.node.attrs,"rms_norm \u2192 RoPE fusion"),headDim:g}},build:e=>({binds:e.binds,outputName:e.outputName,outputShape:e.outputShape,temps:[],dispatches:[{key:Tx,wgsl:()=>Ix,params:Nx(e.rows,e.dim,e.eps,e.headDim),workgroups:{kind:"gridStride",items:e.rows,size:1}}]})});var lc=(e,t,n,r)=>`bmm:v2:f32:${Mr(e,t,r,Cn("bmm",e))}${n===void 0?"":`:rw${n}`}`,uc=(e,t,n,r)=>ft({op:"bmm",v4:e,rows:t,rowWindow:n,geometry:r}),Dx=(e,t,n,r,o)=>{E(e,{batch:t}),E(e,{"A elements (batch * rows * k)":t*n.a*o,"B elements (batch * k * n)":t*o*r,"C elements (batch * rows * n)":t*n.c*r})},pc=(e,t,n,r)=>{let o=Ce("bmm",e,t,n);return Dx("bmm params",r,{a:e,c:e},t,n),o},oy=(e,t,n,r,o,a,s)=>{Ro("bmm row window params",e,{offset:r,rowsFull:o});let i=Ce("bmm",e,t,n);Dx("bmm row window params",s,a==="a"?{a:o,c:e}:{a:e,c:o},t,n);let d=new Uint32Array(8);return d.set(i.subarray(0,3)),d[3]=r,d[4]=o,d};var Ar=256,Fx=`softmax:v2:f32:lastdim:safe:wg${Ar}`,vp=`safe_softmax:v2:f32:lastdim:safe:emptyrow0:wg${Ar}`,uN="3.402823466e38",Sp=4286578688,Wx=e=>`// karume ${e?"safe_softmax":"softmax"} (last dim, f32, safe-softmax: exp(x - amax)${e?", rows whose max is -inf are all 0":""})
struct Params {
  rows: u32,
  dim: u32,
${e?`  neg_inf: u32,
`:""}}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> x: array<f32>;
@group(0) @binding(2) var<storage, read_write> out: array<f32>;

${Ie}

${Tt}

var<workgroup> scratch: array<f32, ${Ar}>;

@compute @workgroup_size(${Ar})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid3: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let lid = lid3.x;
  let dim = params.dim;
${e?`  let neg_inf = bitcast<f32>(params.neg_inf);
`:""}  var row = wid.x;
  while (row < params.rows) {
    let base = row * dim;

    // \u2460 row maximum (the subtrahend of safe-softmax${e?" \u2014 identity is -inf":""})
    var hi = ${e?"neg_inf":`-${uN}`};
    var i = lid;
    while (i < dim) {
      hi = nan_max(hi, x[base + i]);
      i = i + ${Ar}u;
    }
    scratch[lid] = hi;
    workgroupBarrier();
    var stride = ${Ar/2}u;
    while (stride > 0u) {
      if (lid < stride) {
        scratch[lid] = nan_max(scratch[lid], scratch[lid + stride]);
      }
      workgroupBarrier();
      stride = stride / 2u;
    }
${e?`    let row_max = scratch[0u];
    // a row of all -inf (the row torch's guard returns 0 for) \u2014 the subtrahend becomes 0 so no
    // NaN is made
    let empty = row_max == neg_inf;
    let amax = select(row_max, 0.0, empty);
`:`    let amax = scratch[0u];
`}    // make every read of scratch finish before \u2461 overwrites it
    workgroupBarrier();

    // \u2461 \u03A3 exp(x - amax) (the largest element yields exp(0) = 1, so the denominator is always \u2265 1)
    var acc = 0.0;
    var j = lid;
    while (j < dim) {
      acc = acc + exp(x[base + j] - amax);
      j = j + ${Ar}u;
    }
    scratch[lid] = acc;
    workgroupBarrier();
    var stride2 = ${Ar/2}u;
    while (stride2 > 0u) {
      if (lid < stride2) {
        scratch[lid] = scratch[lid] + scratch[lid + stride2];
      }
      workgroupBarrier();
      stride2 = stride2 / 2u;
    }
    let inv = 1.0 / scratch[0u];
    // make every read of scratch[0] finish before the next row overwrites scratch[lid]
    workgroupBarrier();

    // \u2462 write-out (exp takes the same argument as in \u2461 \u2014 it returns the same value, so it is
    // deterministic)
    var o = lid;
    while (o < dim) {
      out[base + o] = ${e?"select(exp(x[base + o] - amax) * inv, 0.0, empty)":"exp(x[base + o] - amax) * inv"};
      o = o + ${Ar}u;
    }
    row = row + nwg.x;
  }
}
`,Ux=Wx(!1),xp=Wx(!0),_p=(e,t,n=!1)=>{if(E("softmax params",{rows:e,dim:t}),Re("softmax params",{dim:t},Ar),t<1)throw new $(`softmax params: dim must be a positive integer (${t})`);let r=new Uint32Array(4);return r[0]=e,r[1]=t,n&&(r[2]=Sp),r};var tr=(e,t)=>t!==void 0&&t<e?{bytes:t,source:"attentionRowBlockMaxBytes"}:{bytes:e,source:"maxStorageBufferBindingSize"},Hs=(e,t,n,r)=>{let o=typeof n=="number"?tr(n,void 0):n,a=o.source==="attentionRowBlockMaxBytes",s=`row-block split (rows ${e} \xD7 ${t}B / limit ${o.bytes}B${a?" \u2014 budget attentionRowBlockMaxBytes":""})`;for(let[p,f]of[["row count",e],["bytes per row",t]])if(!Number.isSafeInteger(f)||f<1)throw new w(`${s}: ${p} must be a positive integer (${f})`);if(t>o.bytes)throw new w(a?`${s}: the temporary for one query row, ${t}B, already exceeds the budget attentionRowBlockMaxBytes (row blocks cannot split it \u2014 set the budget to at least one row)`:`${s}: the temporary for one query row, ${t}B, already exceeds the storage binding limit (a shape row blocks cannot split)`);let i=r??Math.ceil(e/Math.floor(o.bytes/t));if(!Number.isSafeInteger(i)||i<1||i>e)throw new w(`${s}: the block count ${i} must be an integer from 1 to ${e}`);let d=Math.floor(e/i),c=e%i,l=d+(c>0?1:0);if(l*t>o.bytes)throw new w(`${s}: with ${i} blocks, one block of ${l*t}B does not fit ${a?"the budget attentionRowBlockMaxBytes":"the limit"}`);let u=[];for(let p=0,f=0;p<i;p+=1){let m=d+(p<c?1:0);u.push({offset:f,rows:m}),f+=m}return u},jx=De({name:"rowBlockAttention",heads:["bmm"],contract:"E",internals:"private",match:(e,t,n)=>{let r=e[t];if(r?.node.op!=="bmm")return;let o=e[t+1],a=e[t+2],s=e[t+3],i=e[t+4],d=e[t+5],c=e[t+6],l=e[t+7],u=e[t+8];if(o?.node.op!=="reshape"||a?.node.op!=="add"||s?.node.op!==Ra||i?.node.op!=="expand"||d?.node.op!=="reshape"||c?.node.op!=="expand"||l?.node.op!=="reshape"||u?.node.op!=="bmm")return;let p=[r,o,a,s,i,d,c,l,u];if(!$e(p)||o.node.ins[0]!==r.outputs[0].name||a.node.ins[0]!==o.outputs[0].name||s.node.ins[0]!==a.outputs[0].name||i.node.ins[0]!==s.outputs[0].name||d.node.ins[0]!==i.outputs[0].name||l.node.ins[0]!==c.outputs[0].name||u.node.ins[0]!==d.outputs[0].name||u.node.ins[1]!==l.outputs[0].name)return;let[f,m]=r.inputShapes;if(f.length!==3||m.length!==3)return;let[g,y,h]=f,b=m[2];if(g<1||y<1||h<1||b<1)return;let k=[g,y,b],x=[1,g,y,b];if(!T(m,[g,h,b])||!T(r.outputs[0].shape,k)||!T(o.outputs[0].shape,x)||!T(a.inputShapes[1],[1,1,1,b])||!T(a.outputs[0].shape,x)||!T(s.outputs[0].shape,x)||!T(i.inputShapes[0],x)||!T(i.outputs[0].shape,x)||!T(d.outputs[0].shape,k)||!T(c.inputShapes[0],[1,g,b,h])||!T(c.outputs[0].shape,[1,g,b,h])||!T(l.outputs[0].shape,[g,b,h])||!T(u.outputs[0].shape,[g,y,h])||xd(s.node.attrs??{},"row-block attention safe_softmax")!==3||!Jr(p,n))return;let v=[r.node.ins[0],r.node.ins[1],a.node.ins[1],c.node.ins[0]];if(new Set(v).size!==v.length)return;let S=Hs(y,g*b*4,tr(n.limits.maxStorageBufferBindingSize,n.attentionRowBlockMaxBytes),n.rowBlockSplit);return{window:p,chain:p,binds:v,outputName:u.outputs[0].name,outputShape:u.outputs[0].shape,heads:g,queries:y,keys:b,headDim:h,blocks:S,limits:n.limits}},build:e=>{let{heads:t,queries:n,keys:r,headDim:o,blocks:a,limits:s}=e,i=a.length>1,d=s.maxComputeWorkgroupsPerDimension,c=[],l=[];for(let u of a){let p=l.length,f=u.rows,m=t*f*r*4,g=c.length;c.push({byteLength:m,allocBefore:p,releaseAfter:p+1});let y=c.length;c.push({byteLength:m,allocBefore:p+1,releaseAfter:p+2});let h=c.length;c.push({byteLength:m,allocBefore:p+2,releaseAfter:p+3});let b=un(o,r),k=zn(f),x=`row-block bmm(QK) [${t},${f},${o}] \xD7 [${t},${o},${r}]`;l.push({key:lc(b,f,i?"a":void 0),wgsl:()=>uc(b,f,i?"a":void 0),params:i?oy(f,r,o,u.offset,n,"a",t):pc(f,r,o,t),operands:[{kind:"bind",index:0},{kind:"bind",index:1},{kind:"temp",id:g}],workgroups:{kind:"tiled",counts:[D(r,Q(k),d,x),D(f,Y(k),d,x),D(t,1,d,x)]}});let v=[1,t,f,r],S={op:"add",rank:4,dtype:"f32"};l.push({key:zu(S),wgsl:()=>qu(S),params:Ku(S,v,[v,[1,1,1,r]]),paramsStorage:!0,operands:[{kind:"temp",id:g},{kind:"bind",index:2},{kind:"temp",id:y}],workgroups:{kind:"gridStride",items:L(v),size:Ma}}),l.push({key:vp,wgsl:()=>xp,params:_p(t*f,r,!0),operands:[{kind:"temp",id:y},{kind:"temp",id:h}],workgroups:{kind:"gridStride",items:t*f,size:1}});let _=un(r,o),A=zn(f),P=`row-block bmm(PV) [${t},${f},${r}] \xD7 [${t},${r},${o}]`;l.push({key:lc(_,f,i?"c":void 0),wgsl:()=>uc(_,f,i?"c":void 0),params:i?oy(f,o,r,u.offset,n,"c",t):pc(f,o,r,t),operands:[{kind:"temp",id:h},{kind:"bind",index:3},{kind:"output"}],workgroups:{kind:"tiled",counts:[D(o,Q(A),d,P),D(f,Y(A),d,P),D(t,1,d,P)]}})}return{binds:e.binds,outputName:e.outputName,outputShape:e.outputShape,temps:c,dispatches:l}}});var Yo=256,zx=e=>{if(e==="x-sigmoid"||e==="sigmoid-x")return e;throw new $(`silu codegen: invalid input order of mul (${e})`)},qx=e=>`silu:v1:${zx(e)}:f32:wg${Yo}`,Kx=e=>{let t=zx(e);return`// karume SiLU (${t}, f32, staged sigmoid, full-write)
struct Params {
  n: u32,
  reserved0: u32,
  reserved1: u32,
  reserved2: u32,
}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> x: array<f32>;
@group(0) @binding(2) var<storage, read_write> out: array<f32>;
var<workgroup> sigmoid_bits: array<u32, ${Yo}>;

${ls}

@compute @workgroup_size(${Yo})
fn main(
  @builtin(local_invocation_index) lid: u32,
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let blocks = params.n / ${Yo}u +
    select(0u, 1u, params.n % ${Yo}u != 0u);
  var block = wid.x;
  while (block < blocks) {
    let i = block * ${Yo}u + lid;
    if (i < params.n) {
      let x_for_sigmoid = x[i];
      sigmoid_bits[lid] = bitcast<u32>(sigmoid_stable(x_for_sigmoid));
    }
    workgroupBarrier();
    if (i < params.n) {
      let x_for_mul = x[i];
      let sigmoid_after_store = bitcast<f32>(sigmoid_bits[lid]);
      out[i] = ${t==="x-sigmoid"?"x_for_mul * sigmoid_after_store":"sigmoid_after_store * x_for_mul"};
    }
    workgroupBarrier();
    block = block + nwg.x;
  }
}
`},Vx=e=>(E("silu params",{n:e}),new Uint32Array([e,0,0,0]));var Hx=De({name:"silu",heads:["sigmoid"],contract:"E",internals:"private",match:(e,t)=>{let n=e[t];if(n?.node.op!=="sigmoid")return;let r=e[t+1];if(r?.node.op!=="mul")return;let o=[n,r];if(!$e(o))return;let a=n.node.ins[0],s=n.outputs[0].name,i;if(r.node.ins[0]===a&&r.node.ins[1]===s)i="x-sigmoid";else if(r.node.ins[0]===s&&r.node.ins[1]===a)i="sigmoid-x";else return;let d=n.inputShapes[0];if(!(d.length<1||d.some(c=>c<1))&&!(!T(n.outputs[0].shape,d)||r.inputShapes.some(c=>!T(c,d))||!T(r.outputs[0].shape,d)))return{window:o,chain:o,xName:a,outputName:r.outputs[0].name,outputShape:r.outputs[0].shape,multiplyOrder:i}},build:e=>{let t=L(e.outputShape);return{binds:[e.xName],outputName:e.outputName,outputShape:e.outputShape,temps:[],dispatches:[{key:qx(e.multiplyOrder),wgsl:()=>Kx(e.multiplyOrder),params:Vx(t),workgroups:{kind:"gridStride",items:t,size:Yo}}]}}});var fc=256,Yx=`upsample2x:v1:nchw:f32:wg${fc}`,Qx=`// karume upsample2x (NCHW nearest, f32 bits, full-write)
struct Params {
  n: u32,
  width: u32,
  out_width: u32,
  reserved: u32,
}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> x: array<u32>;
@group(0) @binding(2) var<storage, read_write> out: array<u32>;

@compute @workgroup_size(${fc})
fn main(
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let stride = nwg.x * ${fc}u;
  var i = gid.x;
  while (i < params.n) {
    let col = i % params.width;
    let row = i / params.width;
    let base = 2u * row * params.out_width + 2u * col;
    let value = x[i];
    out[base] = value;
    out[base + 1u] = value;
    out[base + params.out_width] = value;
    out[base + params.out_width + 1u] = value;
    i = i + stride;
  }
}
`,Xx=(e,t)=>{if(E("upsample2x params",{n:e,width:t}),t===0)throw new $("upsample2x params: width must be at least 1");if(e%t!==0)throw new $(`upsample2x params: n ${e} is not a whole number of rows of width ${t}`);let n=t*2,r=e*4;return E("upsample2x params",{"2 * width":n,"4 * n":r}),new Uint32Array([e,t,n,0])};var Zx=De({name:"upsample2x",heads:["reshape"],contract:"E",internals:"private",match:(e,t)=>{let n=e[t];if(n?.node.op!=="reshape")return;let r=e[t+1],o=e[t+2],a=e[t+3],s=e[t+4],i=e[t+5];if(r===void 0||o===void 0||a===void 0||s===void 0||i===void 0)return;let d=[n,r,o,a,s,i];if(r.node.op!=="expand"||o.node.op!=="reshape"||a.node.op!=="reshape"||s.node.op!=="expand"||i.node.op!=="reshape"||!$e(d))return;let c=n.node.ins[0];if(r.node.ins[0]!==n.outputs[0].name||o.node.ins[0]!==r.outputs[0].name||a.node.ins[0]!==o.outputs[0].name||s.node.ins[0]!==a.outputs[0].name||i.node.ins[0]!==s.outputs[0].name)return;let l=n.inputShapes[0];if(l.length!==4||l.some(k=>k<1))return;let[u,p,f,m]=l,g=u*p,y=g*f,h=f*2,b=m*2;if([g,y,h,b].every(k=>Number.isSafeInteger(k))&&!(!T(n.outputs[0].shape,[y,m,1])||!T(r.outputs[0].shape,[y,m,2])||!T(o.outputs[0].shape,[g,f,b])||!T(a.outputs[0].shape,[g,f,1,b])||!T(s.outputs[0].shape,[g,f,2,b])||!T(i.outputs[0].shape,[u,p,h,b])))return{window:d,chain:d,inputName:c,inputShape:l,outputName:i.outputs[0].name,outputShape:i.outputs[0].shape,width:m}},build:e=>{let t=L(e.inputShape);return{binds:[e.inputName],outputName:e.outputName,outputShape:e.outputShape,temps:[],dispatches:[{key:Yx,wgsl:()=>Qx,params:Xx(t,e.width),workgroups:{kind:"gridStride",items:t,size:fc}}]}}});var fN=[gx,mx,Rx,Hx,Zx,Gx,Lx,ax,cx,jx],Jx=fN,mN=e=>{let t=e.inputShapes[0];if(t.some(r=>r===0))return!1;let n=-1;for(let r of Mo(e.node.attrs,"permute alias"))if(t[r]!==1){if(r<=n)return!1;n=r}return!0},gN=(e,t)=>e.contract.kind==="reshape"||e.contract.kind==="permute"&&t.has(e.node.ins[0])&&mN(e)||e.contract.kind==="expand"&&T(e.inputShapes[0],e.outputs[0].shape),hN=e=>{let t=new Set,n=new Set;for(let r of e){let o=gN(r,t);if(o&&n.add(r),!o||t.has(r.node.ins[0]))for(let a of r.outputs)t.add(a.name)}return n},ly=new Map,yN=(e,t)=>{if(t.size===0)return{};if(e.node.op===Nn){let r=t.get(e.outputs[0].name);return r===void 0?{}:{packedActivations:{role:"write",scale:r}}}if(e.node.op!=="linear")return{};let n=t.get(e.node.ins[0]);return n===void 0?{}:{packedActivations:{role:"read",scale:n}}},bN=["gelu_tanh","gelu"],wN=(e,t,n)=>{let r=e[t],o=e[t+1];if(o===void 0||o.node.op!=="linear")return;let a=bN.find(u=>u===r.node.op);if(a===void 0)return;let s=[r,o];if(!mp(s)||gp(s)||!$e([r])||!Jr(s,n)||o.node.ins[0]!==r.outputs[0].name)return;let[i]=o.inputShapes,d=n.weightLayouts?.get(o.node.ins[1]),c=d?.storage??"f32",l=Us({plan:o,weightStorage:c,groupSize:d?.storage==="i4"?d.groupSize:void 0,knobs:Zd(n),linearGemv:n.linearGemv,packed:void 0,prologue:{op:a}});if(!(!("choice"in l)||l.choice.id!=="i8a8")&&!(L(i.slice(0,-1))<1)){if(!T(r.inputShapes[0],i)||r.inputDtypes[0]!==o.inputDtypes[0])throw new w(`linear prologue: ${a} input [${r.inputShapes[0].join(",")}] (${r.inputDtypes[0]}) does not match the linear's input [${i.join(",")}] (${o.inputDtypes[0]})`);return{plan:{...o,node:{...o.node,ins:[r.node.ins[0],...o.node.ins.slice(1)]}},prologue:{op:a}}}},sy=[0,2,1,3],ay=["q","k","v"],e_=(e,t)=>e.node.op==="permute"&&e.contract.kind==="permute"&&e.inputShapes[0]?.length===sy.length&&T(Mo(e.node.attrs,"attention permute"),sy)&&$e([e])&&!t.has(e),kN=(e,t)=>{let n={attentionCompute:t.attentionCompute??"f32",attentionScoreStorage:t.attentionScoreStorage??"f32"},[r,o]=e.inputShapes,a=t.attentionDevice;if(a===void 0){if(n.attentionCompute==="a8"&&n.attentionScoreStorage==="none")throw new w(`attention permute: attention [${r.join(",")}] \xD7 [${o.join(",")}]: attentionScoreStorage 'none' needs attentionDevice (whether the attention takes the online kernel, the one route that stores O token-major, depends on the device's subgroups and workgroup-storage limit)`);a=qs}return Ko(n,r[3],o[2],a).online!==void 0},$N=(e,t,n,r)=>{if(n.attentionCompute!=="a8")return;let o=t;for(;o-t<ay.length&&e[o]?.node.op==="permute";)o+=1;let a=e[o];if(a===void 0||a.contract.kind!=="attention"||gp([a])||!mp([a])||!$e([a]))return;let s=new Map;for(let f of e.slice(t,o)){if(!e_(f,r)||!Jr([f,a],n))return;let m=a.node.ins.indexOf(f.outputs[0].name);if(m<0||m>=ay.length)return;s.set(m,f)}let i=e[o+1],d=i!==void 0&&e_(i,r)&&i.node.ins[0]===a.outputs[0].name&&Jr([a,i],n)&&kN(a,n)?i:void 0;if(s.size===0&&d===void 0)return;let c=f=>sy.map(m=>f[m]);for(let[f,m]of s)if(!T(c(m.inputShapes[0]),a.inputShapes[f]))throw new w(`attention permute: ${ay[f]} input [${m.inputShapes[0].join(",")}] is not the head swap of the operand [${a.inputShapes[f].join(",")}]`);if(d!==void 0&&!T(c(a.outputs[0].shape),d.outputs[0].shape))throw new w(`attention permute: output [${d.outputs[0].shape.join(",")}] is not the head swap of the attention's [${a.outputs[0].shape.join(",")}]`);let l={q:s.has(0),k:s.has(1),v:s.has(2),o:d!==void 0},u=(f,m,g)=>{let y=s.get(f);return y===void 0?m:g(y)},p=d===void 0?a.outputs:d.outputs;return{plan:{...a,node:{...a.node,ins:a.node.ins.map((f,m)=>u(m,f,g=>g.node.ins[0])),outs:p.map(f=>f.name)},inputShapes:a.inputShapes.map((f,m)=>u(m,f,g=>g.inputShapes[0])),inputDtypes:a.inputDtypes.map((f,m)=>u(m,f,g=>g.inputDtypes[0])),outputs:p},tokenMajor:l,advance:o-t+1+(d===void 0?0:1)}},iy={identityExpand:0,packedStaticQuantize:0,linearPrologue:0,attentionPermute:0},vN=(e,t)=>Object.keys(e).length===t.length+Object.keys(iy).length,SN=e=>{let t={...Object.fromEntries(e.map(n=>[n.name,0])),...iy};if(!vN(t,e)){let n=e.map(o=>o.name),r=n.filter((o,a)=>n.indexOf(o)!==a||Object.hasOwn(iy,o));throw new w(`fusion rules: the name(s) '${r.join("', '")}' do not have a counter of their own (each rule needs a name of its own, distinct from the annotation counters)`)}return t},uy=(e,t)=>{if(t===void 0||t==="all")return;let n=new Set(e.map(o=>o.name)),r=[...t].filter(o=>!n.has(o));if(r.length!==0)throw new w(`fusion rules: the disabled name(s) '${r.join("', '")}' are not names of the rule list (the rules are ${e.map(o=>`'${o.name}'`).join(", ")})`)},Ys=e=>{if(e===void 0)return Jx;if(!Array.isArray(e))throw new w(`options.fusionRules must be an array of rules built by defineRule of @karume/runtime/kernel (got ${_e(e)})`);let t=[];for(let[n,r]of e.entries()){if(!rx(r))throw new w(`options.fusionRules[${n}] ${hp(r)==="built-in"?"is a built-in rule (the built-in rules are always on)":"is not a rule built by defineRule of @karume/runtime/kernel: either an object defineRule did not make (a hand-written object or a copy of a rule), or a rule defined by another copy of @karume/runtime in the dependency tree (a rule is bound to the runtime copy that defined it \u2014 install one copy)"}`);if(t.some(o=>o.name===r.name))throw new w(`options.fusionRules: the rule '${r.name}' is given twice`);t.push(r)}return[...t,...Jx]},t_=e=>{let t=e.disabledRules;return uy(e.rules,t),t===void 0?e.rules:t==="all"?[]:e.rules.filter(n=>!t.has(n.name))},xN=(e,t,n)=>{let r=new Set([...t.passthrough,...t.deferred]);for(let o of e){if(r.has(o))continue;let a=[...o.outputs.map(s=>s.name),...o.node.ins].find(s=>n.has(s));if(a!==void 0)throw new w(`fusion rule '${t.step.rule}': its step folds the '${o.node.op}' node that ${o.node.ins.includes(a)?"reads":"writes"} '${a}', a value handed over as packed int8 activations on the first scan; an external step may neither take nor produce one`)}},dy=(e,t,n,r)=>{let o=[],a=hN(e),s={...t,packedValues:r,matchContext:Xh(t)},i=SN(t.rules);i.packedStaticQuantize=r.size;let d=i,c=p=>{if(!Object.hasOwn(d,p))throw new w(`fusion rule '${p}': the step's rule name has no counter (the plan's rules are ${t.rules.map(f=>`'${f.name}'`).join(", ")})`);d[p]+=1},l=p=>{let f=a.has(p);f&&p.contract.kind==="expand"&&(i.identityExpand+=1),o.push({kind:"node",plan:p,aliasesInput:f,...yN(p,r)})},u=[...e];for(let p=0;p<u.length;){let f=n.reduce((y,h)=>y??h.apply(u,p,s),void 0);if(f!==void 0){r.size>0&&Ho(f.step.rule)&&xN(u.slice(p,p+f.advance),f,r);for(let h of f.passthrough)l(h);o.push(f.step),c(f.step.rule);let y=p+f.advance-f.deferred.length;f.deferred.forEach((h,b)=>{u[y+b]=h}),p=y;continue}let m=wN(u,p,t);if(m!==void 0){o.push({kind:"node",plan:m.plan,aliasesInput:!1,prologue:m.prologue}),i.linearPrologue+=1,p+=2;continue}let g=$N(u,p,t,a);if(g!==void 0){o.push({kind:"node",plan:g.plan,aliasesInput:!1,tokenMajor:g.tokenMajor}),i.attentionPermute+=Qh(g.tokenMajor),p+=g.advance;continue}l(u[p]),p+=1}return{steps:o,counts:i}},_N=e=>{let t=new Map;for(let n of e)for(let r of n.node.ins){let o=t.get(r);o===void 0?t.set(r,[n]):o.push(n)}return t},py=(e,t,n)=>{if(e.node.op!=="linear"||e.node.ins.length!==3||e.node.ins[0]!==t||e.node.ins[1]===t||e.node.ins[2]===t||!$e([e]))return;let r=n.weightLayouts?.get(e.node.ins[1]);if(r===void 0||r.storage==="f16"||r.storage==="bf16")return;let o=Us({plan:e,weightStorage:r.storage,groupSize:r.storage==="i4"?r.groupSize:void 0,knobs:Zd(n),linearGemv:n.linearGemv,packed:{role:"read"},prologue:void 0});if(!("choice"in o))return;let{id:a}=o.choice;return a==="integer-gemv"||a==="gemv-parallel-packed"?a:void 0},cy=(e,t,n)=>{if(n.packedStaticQuantize!==!0||n.linearGemvReduce!=="parallel"||n.linearCompute!=="f32")return ly;let r=_N(e),o=new Set;for(let s of t)if(!(s.kind!=="fused"||s.rule==="linearStaticQuantize"))for(let i of s.ins)o.add(i);let a=new Map;for(let s of t){if(s.kind!=="node"||s.plan.node.op!==Nn)continue;let[i]=s.plan.outputs;if(n.outputNames.has(i.name)||o.has(i.name)||!$e([s.plan]))continue;let d=i.shape[i.shape.length-1];if(d===void 0||d<=0||d%16!==0)continue;let c=Yn(s.plan.node.attrs,"packed static_quantize");if(!Number.isFinite(c)||c<=0)continue;let l=r.get(i.name)??[];l.length!==0&&l.every(u=>py(u,i.name,n)!==void 0)&&a.set(i.name,c)}return a},n_=(e,t)=>cy(e,dy(e,t,t_(t),ly).steps,t),Ap=(e,t)=>{let n=t_(t),r=dy(e,t,n,ly),o=cy(e,r.steps,t);if(o.size===0)return r;let a=dy(e,t,n,o);return AN(o,cy(e,a.steps,t),t),a},AN=(e,t,n)=>{if(e.size===t.size&&[...e].every(([s,i])=>Object.is(t.get(s),i)))return;let o=n.rules.filter(s=>Ho(s.name)),a=s=>s.size===0?"none":[...s.keys()].map(i=>`'${i}'`).join(", ");throw new w(`fusion rules: the plan changed between the two planning scans (the packed int8 activations were planned as ${a(e)} from the first scan, and the final plan gives ${a(t)}): a rule's matcher is not a pure function of its arguments \u2014 `+(o.length===0?"the list has no external rule":`the external rules in the list are ${o.map(s=>`'${s.name}'`).join(", ")}`))};var Rp=(e,t,n)=>{let r=e.kind==="node"?e.plan.outputs:[{name:e.outputName,shape:e.outputShape}],o=e.kind==="node"&&e.aliasesInput;return r.map(({name:a,shape:s})=>{let i={name:a,uses:t.useCounts.get(a)??0,pinned:t.outputNames.has(a)};return o?{...i,kind:"alias",source:n}:{...i,kind:"alloc",byteLength:L(s)*4}})},mc=e=>e.kind==="node"?e.plan.node.ins:e.ins,RN=(e,t)=>t.operands??[...e.binds.map((n,r)=>({kind:"bind",index:r})),{kind:"output"}],Pp=e=>{let t=[],n=[],r=a=>{if(a.kind==="output")return{kind:"output"};if(a.kind==="bind"){let i=e.binds[a.index];return i===void 0?{kind:"unresolved",operand:"bind",reason:`bind index ${a.index} is outside the ${e.binds.length} declared binds`}:{kind:"bind",index:a.index,name:i}}if(a.kind==="weightScale"){let i=e.binds[a.index];return{kind:"weightScale",index:a.index,name:i}}let s=n[a.id];return s===void 0?{kind:"unresolved",operand:"temp",reason:`unallocated temporary ${a.id}`}:{kind:"temp",temp:s}},o=e.dispatches.map((a,s)=>{let i=[];for(let[l,u]of e.temps.entries())u.allocBefore===s&&(n[l]=t.length,i.push(t.length),t.push(u));let d=RN(e,a).map(r),c=[];for(let l=e.temps.length-1;l>=0;l-=1){if(e.temps[l].releaseAfter!==s)continue;let u=n[l];if(u===void 0)throw new w(`fusion rule '${e.rule}': temporary ${l} is released after dispatch ${s}, before it is allocated`);c.push(u)}return{allocate:i,operands:d,release:c}});return{temps:t,dispatches:o}},Ep=(e,t,n,r)=>{let o=(a,s)=>{throw new w(`fusion rule '${e.rule}': dispatch ${t} ('${e.dispatches[t].key}') declares binding ${a} read_write, but it binds ${s} (an external step writes only its output and its temporaries)`)};r.writes.has(0)&&o(0,"the params");for(let[a,s]of n.entries()){let i=s.kind==="output"||s.kind==="temp"||s.kind==="unresolved"&&s.operand==="temp";if(!r.writes.has(a+1)||i)continue;let d=s.kind==="bind"||s.kind==="weightScale"?s.name:void 0;o(a+1,`the input '${String(d)}'`)}},Op=(e,t,n)=>{if(!t.dispatches.some((o,a)=>o.operands.some((s,i)=>s.kind==="output"&&n[a].writes.has(i+1))))throw new w(`fusion rule '${e.rule}': no dispatch declares the binding of the step's output '${e.outputName}' read_write (its buffer would never be written, and its consumers would read stale data)`)};var ja=16,fy=j.UNIFORM|j.COPY_DST|j.COPY_SRC,my=(e,t,n,r)=>{let o=Rn(r,n);return Ql(`state '${e}'`,t[t.length-1],o),L(t)*lg(o)},Qo=4294967295,za=e=>{let t=new Map;return e.nodes.forEach((n,r)=>{let o=Object.values(n.states);if(o.length===0)return;let a=Wt(n.attrs,`nodes[${r}] (${n.op})`);if(a!==void 0)for(let s of o)t.set(s,a)}),t},PN=(e,t)=>{let n;for(let[r,o]of t){let a=e.get(r)?.shape;if(a===void 0||a.length<3)throw new w(`state '${r}': sliding declaration (window ${o}), but the capacity shape [${a?.join(",")??"?"}] has no readable row capacity C (axis 2)`);let s=a[2]-o;if(s<0)throw new w(`state '${r}': window ${o} exceeds the row capacity ${a[2]}`);n=n===void 0?s:Math.min(n,s)}return n},gy=e=>{if(!Number.isSafeInteger(e)||e<1||e>Qo)throw new w(`chunkLength ${e} is not an integer in 1..${Qo} (the row count of the fixed-length prefill chunk, carried in a u32)`)},Tp=(e,t)=>{if(e===void 0)return;let n=1;for(let[r,o]of e.entries()){if(!Number.isSafeInteger(o)||o<2||o>=t)throw new w(`chunkBuckets[${r}] ${o} is not an integer in 2..${t-1} (1 is the decode shape and chunkLength is the prefill shape itself)`);if(o<=n)throw new w(`chunkBuckets[${r}] ${o} is not greater than the previous ${n} (not strictly ascending). The side that picks the smallest bucket \u2265 queryLength assumes no reordering`);n=o}},hy=(e,t)=>new Set([1,...t,e]),Ip=(e,t)=>{let n=new Set(e.symbols),r=Object.create(null);for(let[o,a]of Object.entries(t??{})){if(!n.has(o))throw new w(`Binding '${o}' is not in the graph's symbols [${e.symbols.join(", ")}]`);if(!Number.isSafeInteger(a)||a<0)throw new w(`Binding '${o}': ${a} is not a non-negative integer`);r[o]=a}return r},Bp=(e,t,n)=>t.map((r,o)=>{if(typeof r=="number")return r;let a=Sn(r);if(!Object.hasOwn(n,a.sym))throw new w(`state '${e}': symbolic dimension '${r}' has the unbound symbol '${a.sym}' (give it in the createGenerationContext bindings \u2014 states are not a binding source)`);let s=Wl(a,n);if(s<1)throw new w(`state '${e}': dimension ${o} has a non-positive capacity ${s} (binding '${a.sym}' = ${n[a.sym]})`);return s}),yy=(e,t,n,r)=>{for(let o of["maxStorageBufferBindingSize","maxBufferSize"]){let a=r[o];if(a!==void 0&&n>a)throw new w(`state '${e}': capacity [${t.join(",")}] takes ${n} bytes, which exceeds ${o} ${a} bytes. Lower the capacity, or split the slot and rebuild the graph`)}},Cp=class e{chunkLength;chunkBuckets;slidingSlack;[B];#e;#t;#n;#r=new Set;#a;#s;#i=new Uint32Array(4);#o=0;#d=0;#c;#l;#p=new Map;#g;#u;#f=!1;#h=!1;#m;constructor(t,n,r,o,a,s,i,d){this.#e=t,this.#t=n,this.#a=r,this.#n=d,this.slidingSlack=d===void 0?PN(n,r):d.slidingSlack,this.#s=o,this.chunkLength=a,this.chunkBuckets=Object.freeze([...s]),this[B]={slots:n,borrowing:d!==void 0,gpu:t.gpu,slidingSlots:r,allowedRows:hy(a,this.chunkBuckets),lengths:o,bytes:d===void 0?[...n.values()].reduce((c,l)=>c+l.byteLength,0)+ja:ja,bindings:i,assertLendable:c=>{if(this.#$(c),this.#n!==void 0)throw new w(`${c}: a borrowing context cannot be a lender (borrowing is not chained)`)},registerBorrower:c=>{this.#$("createGenerationContext(borrow)"),this.#r.add(c)},forgetBorrower:c=>{this.#r.delete(c)},acquireRun:c=>{if(this.#$("run"),this.#c!==void 0)throw new w(`run: a generation run is awaiting commit (written up to pastLength ${this.#c.pastLength} + queryLength ${this.#c.queryLength}). Commit the accepted row count with context.commit(rows) before issuing the next`);if(this.#u!==void 0)throw new w("run: issued concurrently to a GenerationContext with a generation run in progress (the second run would run at the logical length the first one advanced to, while its position inputs still carry the logical length at issue: a position shift that raises no exception). Await the settlement of the previous run before issuing, or use separate contexts");this.#n?.lender[B].acquireRun(c),this.#u=c??"run"},acquireChainedRun:(c,l)=>this.#k(c,l),assertCanDispose:()=>this.#w(),releaseRun:c=>{if(this.#u===void 0)throw new w("releaseRun: a lease was returned with no generation run in progress (broken bookkeeping)");if(c!==void 0||this.#l!==void 0){this.#S(c);return}this.#u=void 0,this.#n?.lender[B].releaseRun()},pastLength:c=>(this.#_("pastLength"),c!==void 0?(this.#R(c,"pastLength"),c.pastLength):(this.#n!==void 0&&(this.#o=this.#n.lender[B].pastLength()),this.#o)),bakedGroups:c=>this.#p.get(c),setBakedGroups:(c,l)=>{this.#p.set(c,l)},dropBakedGroups:c=>{this.#p.delete(c)},writeLengths:(c,l,u,p)=>this.#x(c,l,u,p),advance:(c,l)=>this.#O(c,l),defer:(c,l,u)=>this.#B(c,l,u),poison:c=>this.#G(c),readStateRows:(c,l,u)=>this.#A(c,l,u)}}static async create(t,n){let{gpu:r,graph:o}=t;Te(r,"createGenerationContext");let a=Object.keys(o.states);if(a.length===0)throw new w("This graph has no states declarations (a GenerationContext is the owner of state slots, so it cannot be created for a model without state \u2014 for one-shot execution use Session.run / enqueue directly)");let s=n.chunkLength;gy(s);let i=Object.freeze([...n.chunkBuckets??[]]);Tp(i,s);let d=a.filter(h=>o.states[h].external);if(d.length>0&&n.borrow===void 0)throw new w(`This graph has external state slots [${d.join(", ")}] (the borrowed storage lives in the lender context, so createGenerationContext({ borrow }) is needed)`);if(n.borrow!==void 0){if(d.length===0)throw new w(`borrow can only be given for a graph whose slots are all external (this graph has own slots [${a.join(", ")}])`);return await e.#y(t,n,n.borrow,a)}let c=Ip(o,n.bindings),l=za(o),u=a.map(h=>{let b=Bp(h,o.states[h].shape,c),k=l.has(h),x=my(h,b,k,t.fullStateStorage);return yy(h,b,x,r.limits),{name:h,shape:b,byteLength:x,storage:Rn(t.fullStateStorage,k)}});je(r.device);let p="GenerationContext state allocation",f=[],m=new Map,g=!1,y;try{for(let{name:x,shape:v,byteLength:S,storage:_}of u){let A=r.device.createBuffer({label:`state '${x}'`,size:S,usage:yo});f.push(A),m.set(x,{buffer:A,shape:v,byteLength:S,storage:_})}let h=r.device.createBuffer({label:"generation lengths",size:ja,usage:fy});f.push(h);let b=ze(r.device,p);g=!0;let k=await r[B].raceDeviceLost(b,p);if(k!==void 0)throw k;return y=new e(t,m,l,h,s,i,c),y}finally{if(g||await qe(r.device),y===void 0)for(let h of f)h.destroy()}}static async#y(t,n,r,o){let{gpu:a,graph:s}=t,i=r[B];if(i.assertLendable("createGenerationContext(borrow)"),i.gpu!==a)throw new w("createGenerationContext(borrow): the lender context is on a different GpuContext (device) (slots of another device cannot be bound)");if(n.chunkLength!==1)throw new w(`createGenerationContext(borrow): chunkLength ${n.chunkLength} must be exactly 1 (a borrower's only execution shape is a single decode)`);if(n.bindings!==void 0)throw new w("createGenerationContext(borrow): bindings are inherited from the lender (cannot be passed) \u2014 with two binding points the capacity symbols would diverge and a slot of a different capacity would be read");let d=i.bindings,c=za(s),l=new Map;for(let g of o){let y=i.slots.get(g);if(y===void 0)throw new w(`state '${g}': the lender context has no slot of the same name (an external slot MUST be declared with the same name as the lender's)`);let h=c.get(g),b=i.slidingSlots.get(g);if(h!==b){let v=S=>S?.toString()??"undeclared";throw new w(`state '${g}': attrs.window disagrees with the lender (lender ${v(b)} / borrower ${v(h)}) \u2014 the logical col \u2192 physical row mapping MUST use the same formula for reads and writes`)}let k=Bp(g,s.states[g].shape,d);if(k.length!==y.shape.length||k.some((v,S)=>v!==y.shape[S]))throw new w(`state '${g}': the borrower's declaration [${k.join(",")}] (resolved with the lender's bindings) differs from the actual shape [${y.shape.join(",")}] of the lender's slot`);let x=Rn(t.fullStateStorage,h!==void 0);if(x!==y.storage)throw new w(`state '${g}': this Session stores the slot as ${x} and the lender as ${y.storage} (give both Sessions the same fullStateStorage)`);l.set(g,y)}je(a.device);let u="GenerationContext (borrower) logical-length allocation",p=!1,f,m;try{f=a.device.createBuffer({label:"generation lengths (borrowed)",size:ja,usage:fy});let g=ze(a.device,u);p=!0;let y=await a[B].raceDeviceLost(g,u);if(y!==void 0)throw y;let h=new e(t,l,za(s),f,1,[],d,{lender:r,slidingSlack:r.slidingSlack});return i.registerBorrower(h),m=h,m}finally{p||await qe(a.device),m===void 0&&f?.destroy()}}static async#b(t,n,r,o){let{gpu:a}=t;je(a.device);let s="GenerationContext fork (state copy)",i=[],d=new Map,c=!1,l;try{let u=a.device.createCommandEncoder({label:"generation context fork"});for(let[y,h]of n.#t){let b=a.device.createBuffer({label:`state '${y}'`,size:h.byteLength,usage:yo});i.push(b),d.set(y,{buffer:b,shape:h.shape,byteLength:h.byteLength,storage:h.storage}),u.copyBufferToBuffer(h.buffer,0,b,0,h.byteLength)}let p=a.device.createBuffer({label:"generation lengths",size:ja,usage:fy});i.push(p),a.device.queue.submit([u.finish()]);let f=ze(a.device,s);c=!0;let m=await a[B].raceDeviceLost(f,s);if(m!==void 0)throw m;let g=new e(t,d,n.#a,p,n.chunkLength,n.chunkBuckets,n[B].bindings);return g.#o=r,g.#d=o,l=g,l}finally{if(c||await qe(a.device),l===void 0)for(let u of i)u.destroy()}}get pastLength(){return this.#$("pastLength"),this.#o}get pendingCommit(){return this.#$("pendingCommit"),this.#c}commit(t){if(this.#$("commit"),this.#P("commit"),this.#u!==void 0)throw new w("commit: cannot commit while a generation run is in progress (await the run's settlement before calling)");let n=this.#c;if(n===void 0)throw new w("commit: no generation run is awaiting commit (only a run issued with GenerationRun.commit 'deferred' needs a commit)");if(!Number.isSafeInteger(t)||t<0)throw new w(`commit: accepted row count ${t} is not a non-negative integer`);if(t>n.queryLength)throw new w(`commit: accepted row count ${t} exceeds the queryLength ${n.queryLength} of the pending run (rows that were not written cannot be committed)`);this.#C(n.pastLength,"commit");let r=n.pastLength+t;if(r>Qo)throw new w(`commit: pastLength ${n.pastLength} + accepted row count ${t} = ${r} exceeds the u32 limit ${Qo} (the logical length is carried in a u32)`);this.#o=r,this.#c=void 0}rewind(t){if(this.#$("rewind"),this.#P("rewind"),this.#u!==void 0)throw new w("rewind: cannot rewind while a generation run is in progress (a run decides its uniform and dispatch count from the pastLength captured at its head, so moving it from the side splits the logical length the GPU saw from the basis of the advance). Await the run's settlement before calling");if(this.#c!==void 0)throw new w(`rewind: cannot rewind while a generation run is awaiting commit (pastLength ${this.#c.pastLength} + queryLength ${this.#c.queryLength} already written into the physical ring). Commit with context.commit(rows) before calling`);if(this.#a.size>0)throw new w(`rewind: a context with sliding slots [${[...this.#a.keys()].join(", ")}] cannot be rewound (after eviction the ring's physical layout no longer matches the logical range). Only a context whose slots are all non-sliding can rewind; recovery is a new context`);if(!Number.isSafeInteger(t)||t<0)throw new w(`rewind: position ${t} is not a non-negative integer`);if(t>this.#o)throw new w(`rewind: position ${t} exceeds the current pastLength ${this.#o} (moving forward happens only through a successful run)`);this.#o=t}fork(){let t,n;try{if(this.#$("fork"),this.#n!==void 0)throw new w("fork: a borrowing context cannot be forked (its slots belong to the lender \u2014 to branch, fork the lender and reopen the borrower against the copy)");if(this.#u==="batch")throw new w("fork: the GenerationContext is waiting for the final settlement of a batch (fork it after finish)");if(this.#u!==void 0)throw new w("fork: cannot fork while a generation run is in progress (a borrower's run also takes the lender's reservation). Await the run's settlement before calling");if(this.#c!==void 0)throw new w(`fork: a generation run is awaiting commit (written up to pastLength ${this.#c.pastLength} + queryLength ${this.#c.queryLength}). Commit with context.commit(rows) before calling`);t=this.#o,n=this.#d}catch(o){return Promise.reject(o)}let r=this.#e;return r.adopt(()=>e.#b(r,this,t,n),"fork: cannot fork a GenerationContext on a disposed Session (the Session's dispose was issued before the fork, or while the copy was being allocated)")}dispose(){try{this.#w()}catch(t){return Promise.reject(t)}return this.#r.size>0&&this.#m===void 0?Promise.reject(new w(`dispose: ${this.#r.size} contexts are borrowing this GenerationContext (the borrowers' bind groups hold the lender's slots). Dispose the borrowers first`)):(this.#f=!0,this.#m??=this.#e.serialize(async()=>{this.#h=!0;try{await this.#e.flush()}finally{if(this.#n===void 0)for(let t of this.#t.values())t.buffer.destroy();else this.#n.lender[B].forgetBorrower(this);this.#s.destroy(),this.#p.clear(),this.#c=void 0,this.#e.forget(this)}this.#n===void 0&&await this.#e.releaseDestroyed()}),this.#m)}#w(){if(this.#u==="batch")throw new w("dispose: the GenerationContext is waiting for the final settlement of a batch (dispose it after finish)")}#A(t,n,r){let o=`readStateRows('${t}')`,a,s;try{if(this.#$(o),this.#n!==void 0)throw new w(`${o}: a borrowing context's slots belong to the lender (read them from the lender context)`);if(this.#u!==void 0)throw new w(`${o}: cannot read while a generation run or a batch is in progress on this context (await its settlement before calling)`);let i=this.#t.get(t);if(i===void 0)throw new w(`${o}: no state slot of that name (the slots: ${[...this.#t.keys()].join(" / ")})`);if(i.shape.length!==4)throw new w(`${o}: the slot's shape [${i.shape.join(",")}] is not [B,Hkv,C,D]`);if(!Number.isSafeInteger(n)||!Number.isSafeInteger(r)||n<0||r<=n)throw new w(`${o}: rows [${n}, ${r}) are not a non-empty range of non-negative integers`);if(r>this.#o)throw new w(`${o}: rows [${n}, ${r}) reach past the committed logical length ${this.#o}`);s=this.#a.get(t);let d=this.#d-i.shape[2];if(s!==void 0&&n<d)throw new w(`${o}: rows below ${d} are overwritten in the sliding ring of ${i.shape[2]} rows (rows were written up to ${this.#d}); rows [${n}, ${r}) cannot be read`);a=i}catch(i){return Promise.reject(i)}return this.#e.serialize(async()=>{this.#_(o),await this.#e.flush();let{gpu:i}=this.#e;Te(i,o);let[d,c,l,u]=a.shape,p=d*c,f=r-n,m=u*lg(a.storage),g=p*f*m;je(i.device);let y=!1,h;try{h=i.device.createBuffer({label:`state '${t}' readback`,size:g,usage:j.COPY_DST|j.MAP_READ});let b=i.device.createCommandEncoder({label:`state '${t}' readback`});for(let S=0;S<p;S+=1)for(let _=n;_<r;){let A=s===void 0?_:_%l,P=Math.min(r-_,l-A);b.copyBufferToBuffer(a.buffer,(S*l+A)*m,h,(S*f+_-n)*m,P*m),_+=P}i.device.queue.submit([b.finish()]);let k=ze(i.device,o);y=!0;let x=await i[B].raceDeviceLost(k,o);if(x!==void 0)throw x;await i[B].raceDeviceLost(h.mapAsync(ut.READ),o);let v=new Uint8Array(h.getMappedRange().slice(0));return h.unmap(),{shape:a.shape,storage:a.storage,window:s,start:n,end:r,bytes:v}}finally{y||await qe(i.device),h?.destroy()}})}#x(t,n,r,o){this.#_("writeLengths"),r===void 0?this.#C(t,"writeLengths"):this.#T(r,t,n,"writeLengths"),this.#E(n,"writeLengths"),this.#i[0]=t,this.#i[1]=n,this.#i[2]=o===void 0?0:t+o.start,this.#i[3]=o===void 0?0:t+o.end,this.#e.gpu.device.queue.writeBuffer(this.#s,0,this.#i)}#O(t,n){this.#_("advance"),this.#P("advance"),this.#C(t,"advance"),this.#E(n,"advance");let r=this.#o+n;if(r>Qo)throw new w(`advance: pastLength ${this.#o} + queryLength ${n} = ${r} exceeds the u32 limit ${Qo} (the logical length is carried in a u32)`);this.#o=r,this.#d=Math.max(this.#d,r)}#B(t,n,r){if(this.#_("defer"),this.#P("defer"),r!==void 0){this.#v(r,t,n);return}if(this.#C(t,"defer"),this.#E(n,"defer"),this.#c!==void 0)throw new w(`defer: a generation run is already awaiting commit (pastLength ${this.#c.pastLength} / queryLength ${this.#c.queryLength}) \u2014 internal invariant violated`);this.#c=Object.freeze({pastLength:t,queryLength:n}),this.#d=Math.max(this.#d,t+n)}#k(t,n){this.#$("run"),this.#P("run (chain)"),this.#E(t,"run (chain)");let r=this.#l;if(this.#u!==void 0&&(r===void 0||n===void 0||r.scope!==n))throw new w("run: a chained run was issued to a GenerationContext with a generation run in progress outside its BatchScope (only the chained runs of one batch may be unsettled together). Await the settlement of the previous run before issuing");let o=this.#c,a=r?.end??(o===void 0?this.#o:o.pastLength+o.queryLength),s=a+t-this.#o,i=this.slidingSlack;if(i!==void 0&&s>i)throw new w(`run: the chained run would leave ${s} rows uncommitted (pastLength ${this.#o}, this run at ${a} + queryLength ${t}), more than the sliding ring's slack ${i} (rejected rows would overwrite live past KV). Commit before chaining further`);if(s>this.chunkLength)throw new w(`run: the chained run would leave ${s} rows uncommitted, more than chunkLength ${this.chunkLength} (a chain is bounded like one deferred run of its total rows)`);if(a+t>Qo)throw new w(`run: the chained run ends at ${a+t}, beyond the u32 limit ${Qo} (the logical length is carried in a u32)`);let d=Object.freeze({pastLength:a,queryLength:t});return r===void 0?this.#l={scope:n,runs:new Set([d]),end:a+t}:(r.runs.add(d),r.end=a+t),this.#u=n===void 0?"run":"batch",d}#S(t){let n=this.#l;if(t===void 0||n===void 0||!n.runs.delete(t))throw new w("releaseRun: a chained run's lease does not match the runs in flight (broken bookkeeping)");n.end===t.pastLength+t.queryLength&&(n.end=t.pastLength),!(n.runs.size>0)&&(this.#l=void 0,this.#u=void 0)}#R(t,n){if(this.#l?.runs.has(t)!==!0)throw new w(`${n}: the chained run (pastLength ${t.pastLength}) is not in flight on this context \u2014 internal invariant violated`)}#T(t,n,r,o){if(this.#R(t,o),t.pastLength!==n||t.queryLength!==r)throw new w(`${o}: the run captured pastLength ${n} / queryLength ${r}, but its reservation is ${t.pastLength} / ${t.queryLength} \u2014 internal invariant violated`)}#v(t,n,r){this.#T(t,n,r,"defer"),this.#E(r,"defer");let o=this.#c,a=o===void 0?this.#o:o.pastLength+o.queryLength;if(n!==a)throw new w(`defer: the chained run at pastLength ${n} does not continue the uncommitted range ending at ${a} \u2014 internal invariant violated`);this.#c=Object.freeze({pastLength:o?.pastLength??n,queryLength:(o?.queryLength??0)+r}),this.#d=Math.max(this.#d,n+r)}#G(t){this.#g??=t}#$(t){if(this.#f)throw new w(`${t}: a disposed GenerationContext cannot be used`);this.#I(t)}#_(t){if(this.#h)throw new w(`${t}: a disposed GenerationContext cannot be used`);this.#I(t)}#P(t){if(this.#n!==void 0)throw new w(`${t}: a borrowing context has no logical length (advancing and rewinding happen on the lender context's side)`)}#I(t){if(Te(this.#e.gpu,t),this.#g!==void 0)throw new w(`${t}: a poisoned GenerationContext cannot be used (${this.#g}). Recovery is a new context + rebuilding the state on the host`)}#C(t,n){if(t!==this.#o)throw new w(`${n}: the pastLength ${t} the run captured differs from the context's current value ${this.#o} (the logical length of a run in progress moved from the side \u2014 internal invariant violated)`)}#E(t,n){if(!Number.isSafeInteger(t)||t<1)throw new w(`${n}: queryLength ${t} is not an integer \u2265 1`);if(t>this.chunkLength)throw new w(`${n}: queryLength ${t} exceeds chunkLength ${this.chunkLength} (prefill is a fixed-length chunk + pad, decode is 1)`)}};var Xo={maxBufferSize:256*1024*1024,maxStorageBufferBindingSize:128*1024*1024,offsetAlignment:256},EN=(e,t)=>e.start<t.end&&t.start<e.end,ON=e=>{for(let[t,n]of Object.entries(e))if(!Number.isSafeInteger(n)||n<4)throw new w(`invalid transient plan limit ${t}: ${n}`);if(e.offsetAlignment%4!==0)throw new w(`transient plan offsetAlignment must be a multiple of 4: ${e.offsetAlignment}`)},r_=(e,t,n,r)=>{let o=[],a=new Array(t.length),s=new Array(t.length).fill(-1),i=[],d=0,c=u=>Math.ceil(u/r.offsetAlignment)*r.offsetAlignment;for(let u of e){let p=t[u];for(let b of n[u])s[b]>=0&&(i[s[b]]=u);let f;for(let b=0;b<o.length;b+=1){let k=o[b];if(i[b]===u)continue;let x=k.placed.filter(_=>EN(p,t[_])).map(_=>a[_]).sort((_,A)=>_.offset-A.offset),v=0;for(let _ of x){if(v+p.byteLength<=_.offset)break;v=Math.max(v,c(_.offset+_.byteLength))}if(v+p.byteLength>r.maxBufferSize)continue;let S=Math.max(0,v+p.byteLength-k.size);(f===void 0||S<f.growth)&&(f={region:b,offset:v,growth:S})}if(f===void 0||f.growth>=p.byteLength){s[u]=o.length,a[u]={region:o.length,offset:0,byteLength:p.byteLength},o.push({placed:[u],size:p.byteLength});continue}let{region:m,offset:g}=f,y=o[m];s[u]=m,a[u]={region:m,offset:g,byteLength:p.byteLength};let h=g+p.byteLength;y.placed.some(b=>a[b].offset<h&&g<a[b].offset+a[b].byteLength)&&(d+=1),y.placed.push(u),y.size=Math.max(y.size,h)}let l=o.map(u=>an(u.size));return{regions:l,slots:a,sharedSlots:d,totalBytes:l.reduce((u,p)=>u+p,0)}},Np=(e,t)=>{ON(t);let n=[],r=new Map,o=new Map,a=[],s=[],i=0,d=(v,S)=>{let _=n.length;return n.push({byteLength:an(v),start:i,end:1/0,label:S,pinned:!1}),a.push([]),i+=1,_},c=(v,S,_)=>{v!==void 0&&(_&&(n[v].pinned=!0),r.set(v,(r.get(v)??0)+S+1))},l=v=>{if(v===void 0)return;let S=(r.get(v)??0)-1;if(S<0)throw new w(`transient plan: '${n[v].label}' has a negative reference count (released too often \u2014 wrong consumer count)`);r.set(v,S),!(S>0||n[v].pinned)&&(n[v].end=i,i+=1)},u=(v,S)=>v.kind==="temp"?S[v.id]:o.get(v.name);e.forEach((v,S)=>{let _=v.outputs.map(P=>{let C=P.kind==="alias"?P.source===void 0?void 0:o.get(P.source):d(P.byteLength,P.name);return c(C,P.uses,P.pinned),C===void 0?o.delete(P.name):o.set(P.name,C),C}),A=[];v.dispatches.forEach((P,C)=>{v.temps.forEach((O,I)=>{if(O.allocBefore!==C)return;let U=d(O.byteLength,`step ${S} temporary ${I}`);c(U,0,!1),A[I]=U});let G=P.reads.map(O=>u(O,A)).filter(O=>O!==void 0),M=P.writes.map(O=>u(O,A)).filter(O=>O!==void 0);for(let O of G)for(let I of M)O!==I&&(a[O].push(I),a[I].push(O));for(let O=v.temps.length-1;O>=0;O-=1)v.temps[O].releaseAfter===C&&l(A[O])});for(let P of v.releases)l(o.get(P));for(let P of _)l(P);s.push({outputs:v.outputs.map((P,C)=>P.kind==="alias"?void 0:_[C]),temps:A})});let p=[...r].filter(([v,S])=>S>0&&!n[v].pinned);if(p.length>0)throw new w(`transient plan: intermediates are left unreleased (wrong consumer count): ${p.map(([v,S])=>`'${n[v].label}' (refs=${S})`).join(" / ")}`);let f=Math.min(t.maxStorageBufferBindingSize,t.maxBufferSize),m=n.filter(v=>v.byteLength>f);if(m.length>0)throw new w(`intermediate buffers exceed the device limits (maxStorageBufferBindingSize ${t.maxStorageBufferBindingSize} / maxBufferSize ${t.maxBufferSize}): ${m.map(v=>`'${v.label}' ${v.byteLength}B`).join(" / ")}`);let g=0;for(let v of n){let S=0;for(let _ of n)_.start<=v.start&&v.start<_.end&&(S+=_.byteLength);g=Math.max(g,S)}let y=(v,S)=>n[S].byteLength-n[v].byteLength,h=v=>(Number.isFinite(n[v].end)?n[v].end:i)-n[v].start,b=n.map((v,S)=>S),x=r_([...b].sort((v,S)=>y(v,S)||n[v].start-n[S].start||v-S),n,a,t);if(x.totalBytes>g){let v=r_([...b].sort((S,_)=>y(S,_)||h(_)-h(S)||n[S].start-n[_].start||S-_),n,a,t);v.totalBytes<x.totalBytes&&(x=v)}return{regions:x.regions,slots:x.slots,steps:s,pinned:new Set(n.flatMap((v,S)=>v.pinned?[S]:[])),totalBytes:x.totalBytes,peakLiveBytes:g,sharedSlots:x.sharedSlots}};var to=Symbol("karume.i8a8Dot"),Ln=Symbol("karume.reorderStrategies"),Qs=Symbol("karume.rowBlockSplit"),Xs=Symbol("karume.disabledFusionRules"),gc=256*1024*1024;var Ye=256,by=`argmax:v2:f32>i32:lastdim:minindex:wg${Ye}`,o_=4286578688,a_=["// karume argmax (last dim, f32>i32, min-index tie-break, -inf identity)","struct Params {","  rows: u32,","  dim: u32,","  neg_inf: u32,","}","@group(0) @binding(0) var<uniform> params: Params;","@group(0) @binding(1) var<storage, read> x: array<u32>;","@group(0) @binding(2) var<storage, read_write> out: array<i32>;","",us,"",`var<workgroup> scratch_value: array<u32, ${Ye}>;`,`var<workgroup> scratch_index: array<u32, ${Ye}>;`,"",`@compute @workgroup_size(${Ye})`,"fn main(","  @builtin(workgroup_id) wid: vec3<u32>,","  @builtin(local_invocation_id) lid3: vec3<u32>,","  @builtin(num_workgroups) nwg: vec3<u32>,",") {","  let lid = lid3.x;","  let dim = params.dim;","  let neg_inf = f32_rank_key(params.neg_inf);","  var row = wid.x;","  while (row < params.rows) {","    let base = row * dim;","    // the identity is the weakest in value and index (sentinel dim = no candidate) \u2014 even in","    // an all -inf row a real element wins on index, so the result is always the smallest index","    var best = neg_inf;","    var best_at = dim;","    var i = lid;","    while (i < dim) {","      let v = f32_rank_key(x[base + i]);","      if (rank_key_beats(v, i, best, best_at)) {","        best = v;","        best_at = i;","      }",`      i = i + ${Ye}u;`,"    }","    scratch_value[lid] = best;","    scratch_index[lid] = best_at;","    workgroupBarrier();",`    var stride = ${Ye/2}u;`,"    while (stride > 0u) {","      if (lid < stride) {","        let other = scratch_value[lid + stride];","        let other_at = scratch_index[lid + stride];","        if (rank_key_beats(other, other_at, scratch_value[lid], scratch_index[lid])) {","          scratch_value[lid] = other;","          scratch_index[lid] = other_at;","        }","      }","      workgroupBarrier();","      stride = stride / 2u;","    }","    if (lid == 0u) {","      out[row] = i32(scratch_index[0u]);","    }","    // make every read of scratch[0] finish before the next row overwrites scratch","    workgroupBarrier();","    row = row + nwg.x;","  }","}",""].join(`
`),s_=(e,t)=>{if(E("argmax params",{rows:e,dim:t}),Re("argmax params",{dim:t},Ye),t<1)throw new $(`argmax params: dim must be a positive integer (${t})`);let n=new Uint32Array(4);return n[0]=e,n[1]=t,n[2]=o_,n},i_=16,hc=Ye*i_,BN=hc*4,wy=`argmax:v2:f32>i32:lastdim:minindex:split-partial:wg${Ye}e${i_}`,d_=`argmax:v2:f32>i32:lastdim:minindex:split-merge:wg${Ye}`,qa=e=>e>=BN?Math.ceil(e/hc):0,Gp=e=>{let t=qa(e);return t<=65535?t:0},Mp=(e,t)=>e*t*8,c_=[`    var stride = ${Ye/2}u;`,"    while (stride > 0u) {","      if (lid < stride) {","        let other = scratch_value[lid + stride];","        let other_at = scratch_index[lid + stride];","        if (rank_key_beats(other, other_at, scratch_value[lid], scratch_index[lid])) {","          scratch_value[lid] = other;","          scratch_index[lid] = other_at;","        }","      }","      workgroupBarrier();","      stride = stride / 2u;","    }"].join(`
`),l_=["// karume argmax split partial (last dim, f32>i32, min-index tie-break, -inf identity)","struct Params {","  rows: u32,","  dim: u32,","  groups: u32,","  neg_inf: u32,","}","@group(0) @binding(0) var<uniform> params: Params;","@group(0) @binding(1) var<storage, read> x: array<u32>;","@group(0) @binding(2) var<storage, read_write> partial: array<u32>;","",us,"",`var<workgroup> scratch_value: array<u32, ${Ye}>;`,`var<workgroup> scratch_index: array<u32, ${Ye}>;`,"",`@compute @workgroup_size(${Ye})`,"fn main(","  @builtin(workgroup_id) wid: vec3<u32>,","  @builtin(local_invocation_id) lid3: vec3<u32>,","  @builtin(num_workgroups) nwg: vec3<u32>,",") {","  let lid = lid3.x;","  let dim = params.dim;","  let neg_inf = f32_rank_key(params.neg_inf);","  // x axis = span (1 workgroup = 1 span; exceeding the limit fails loudly), y axis = row (grid-stride)","  let group = wid.x;",`  let start = group * ${hc}u;`,`  let end = min(start + ${hc}u, dim);`,"  var row = wid.y;","  while (row < params.rows) {","    let base = row * dim;","    var best = neg_inf;","    var best_at = dim;","    var i = start + lid;","    while (i < end) {","      let v = f32_rank_key(x[base + i]);","      if (rank_key_beats(v, i, best, best_at)) {","        best = v;","        best_at = i;","      }",`      i = i + ${Ye}u;`,"    }","    scratch_value[lid] = best;","    scratch_index[lid] = best_at;","    workgroupBarrier();",c_,"    if (lid == 0u) {","      let at = (row * params.groups + group) * 2u;","      partial[at] = scratch_value[0u];","      partial[at + 1u] = scratch_index[0u];","    }","    workgroupBarrier();","    row = row + nwg.y;","  }","}",""].join(`
`),u_=e=>[e?"// karume topk k=1 split merge (raw input bits and minimum index)":"// karume argmax split merge (partials [rows, groups, 2] -> i32 index per row)","struct Params {","  rows: u32,","  dim: u32,","  groups: u32,","  neg_inf: u32,","}","@group(0) @binding(0) var<uniform> params: Params;","@group(0) @binding(1) var<storage, read> partial: array<u32>;","@group(0) @binding(2) var<storage, read_write> out: array<i32>;",...e?["@group(0) @binding(3) var<storage, read_write> value: array<u32>;","@group(0) @binding(4) var<storage, read> input: array<u32>;"]:[],"",us,"",`var<workgroup> scratch_value: array<u32, ${Ye}>;`,`var<workgroup> scratch_index: array<u32, ${Ye}>;`,"",`@compute @workgroup_size(${Ye})`,"fn main(","  @builtin(workgroup_id) wid: vec3<u32>,","  @builtin(local_invocation_id) lid3: vec3<u32>,","  @builtin(num_workgroups) nwg: vec3<u32>,",") {","  let lid = lid3.x;","  let groups = params.groups;","  let neg_inf = f32_rank_key(params.neg_inf);","  var row = wid.x;","  while (row < params.rows) {","    let base = row * groups * 2u;","    var best = neg_inf;","    var best_at = params.dim;","    var g = lid;","    while (g < groups) {","      let v = partial[base + g * 2u];","      let v_at = partial[base + g * 2u + 1u];","      if (rank_key_beats(v, v_at, best, best_at)) {","        best = v;","        best_at = v_at;","      }",`      g = g + ${Ye}u;`,"    }","    scratch_value[lid] = best;","    scratch_index[lid] = best_at;","    workgroupBarrier();",c_,"    if (lid == 0u) {","      out[row] = i32(scratch_index[0u]);",...e?["      value[row] = input[row * params.dim + scratch_index[0u]];"]:[],"    }","    workgroupBarrier();","    row = row + nwg.x;","  }","}",""].join(`
`),p_=u_(!1),f_=`topk:v2:f32+i32:lastdim:desc:minindex:k1:split-merge:wg${Ye}`,m_=()=>u_(!0),g_=(e,t,n)=>{if(E("argmax split params",{rows:e,dim:t,groups:n}),Re("argmax split params",{dim:t},hc),t<1||n<1||n!==qa(t))throw new $(`argmax split params: dim ${t} / groups ${n} does not match the split shape (expected ${qa(t)} segments)`);let r=new Uint32Array(4);return r[0]=e,r[1]=t,r[2]=n,r[3]=o_,r};var Lp=class{#e=[];#t=[];allocTemp(t){let n=this.#e.length;return this.#e.push({byteLength:t,allocBefore:this.#t.length,releaseAfter:-1}),{kind:"temp",id:n}}releaseTemp(t){this.#e[t.id].releaseAfter=this.#t.length-1}dispatch(t){this.#t.push(t)}get temps(){return this.#e}get dispatches(){return this.#t}},b_=e=>{let t=e.outputs.map(o=>o.name),n=w_(t),r=e.dispatches.length;e.temps.forEach((o,a)=>{if(!Number.isSafeInteger(o.byteLength)||o.byteLength<1||!Number.isSafeInteger(o.allocBefore)||!Number.isSafeInteger(o.releaseAfter)||o.allocBefore<0||o.releaseAfter<o.allocBefore||o.releaseAfter>=r)throw new w(`${n}: temporary ${a} has a declared lifetime [${o.allocBefore}, ${o.releaseAfter}] that does not close within the ${r} dispatches (${o.byteLength}B)`)}),e.dispatches.forEach((o,a)=>{for(let s of o.bindings){let{source:i}=s;if(i.kind==="temp"){if(!Number.isSafeInteger(i.id))throw new w(`${n}: dispatch '${o.key}' binding ${s.binding} has a temporary index ${i.id} that is not an integer`);if(i.id<0||i.id>=e.temps.length)throw new w(`${n}: dispatch '${o.key}' binding ${s.binding} points to temporary ${i.id}, but ${e.temps.length} are declared`);ky(t,a,o.key,s.binding,i.id,e.temps[i.id])}}})},w_=e=>`step '${e.join(", ")}'`,ky=(e,t,n,r,o,a)=>{if(t<a.allocBefore||t>a.releaseAfter)throw new w(`${w_(e)}: dispatch ${t} '${n}' binding ${r} references temporary ${o} outside its live range [${a.allocBefore}, ${a.releaseAfter}]`)},$y=(e,t)=>{for(let n of e){if(t.has(n))continue;let r=[...t].filter(o=>o!==1);throw new w(`the physical chunk row count ${n} of the state node does not match the fixed chunk contract (only the prefill form's {${r.join(", ")}} or the decode form's 1 is allowed)`)}},vy=(e,t,n,r)=>{$y(e.chunkRows,t);for(let o of e.chunkRows)if(r>o)throw new w(`queryLength ${r} exceeds the physical chunk row count ${o} of the state node (prefill is a fixed-length chunk + pad, decode is 1)`);for(let[o,a]of e.fullCapacities)if(n+r>a)throw new w(`state '${o}': pastLength ${n} + queryLength ${r} exceeds the full slot's capacity ${a} (a slot that is not sliding does not wrap)`)},h_=e=>e.offset===void 0?{buffer:e.buffer}:{buffer:e.buffer,offset:e.offset,size:e.size},k_=(e,t)=>{if(e.kind==="resident")return{buffer:e.buffer,readable:!0};let n=t.get(e.name);if(n===void 0)throw new w(`no buffer for value '${e.name}'`);return n},CN=(e,t)=>{if(t===void 0)throw new w(`${e.kind==="lengths"?"logical-length uniform":`state slot '${e.name}'`}: tried to run a dispatch that binds it without a GenerationContext`);if(e.kind==="lengths")return t.lengths;let n=t.slots.get(e.name);if(n===void 0)throw new w(`state slot '${e.name}' has no buffer in the GenerationContext`);return n},TN=(e,t,n,r)=>{switch(e.kind){case"temp":return h_(n[e.id]);case"state":case"lengths":return{buffer:CN(e,r)};default:return h_(k_(e,t))}},IN=(e,t)=>{if(typeof e.workgroups!="function")return e.workgroups;if(t===void 0)throw new w(`dispatch '${e.key}': tried to run a dispatch whose workgroup count is derived from the logical length without a GenerationContext`);return e.workgroups(t.past,t.query)},NN=(e,t,n,r)=>{typeof t.workgroups=="function"&&(r[0]===0||r[1]===0||r[2]===0)||e.dispatch(t.pipeline,n,r,t.key)},$_=e=>e.bindings.some(t=>t.source.kind==="state"||t.source.kind==="lengths"),GN=(e,t,n)=>e.createBindGroup({layout:t.layout,entries:[{binding:0,resource:{buffer:t.params}},...t.bindings.map(r=>({binding:r.binding,resource:n(r.source)}))]}),MN=e=>e.map(t=>({outputs:t.outputs.map(n=>({name:n.name,kind:n.kind,byteLength:n.kind==="alloc"?n.byteLength:0,source:n.kind==="alias"&&n.source.kind==="value"?n.source.name:void 0,uses:n.uses,pinned:n.pinned})),temps:t.temps,dispatches:t.dispatches.map(n=>{let r=[],o=[];for(let a of n.bindings){let{source:s}=a;if(s.kind!=="value"&&s.kind!=="temp")continue;let i=s.kind==="value"?{kind:"value",name:s.name}:{kind:"temp",id:s.id};if(n.roles.writes.has(a.binding))o.push(i);else if(n.roles.reads.has(a.binding))r.push(i);else throw new w(`dispatch '${n.key}' binding ${a.binding} has no WGSL storage declaration (the read / read-write role cannot be taken from it)`)}return{reads:r,writes:o}}),releases:t.releases})),Sy=(e,t)=>Np(MN(e),t),y_=(e,t,n)=>{let r=e===void 0?void 0:t.slots[e],o=r===void 0?void 0:n[r.region];if(e===void 0||r===void 0||o===void 0)throw new w(`no region buffer for slot ${e}`);return{buffer:o,offset:r.offset,size:r.byteLength,readable:t.pinned.has(e)}},xy=(e,t,n,r)=>{let{device:o,plan:a,regions:s}=t,i=new Map([...t.inputs].map(([c,l])=>[c,{buffer:l,readable:!0}])),d=[];return e.forEach((c,l)=>{let u=a.steps[l];c.outputs.forEach((f,m)=>{i.set(f.name,f.kind==="alias"?k_(f.source,i):y_(u.outputs[m],a,s))});let p=u.temps.map(f=>y_(f,a,s));d.push(c.dispatches.map(f=>n(f)?GN(o,f,m=>TN(m,i,p,r)):void 0))}),{groups:d,values:i}},v_=(e,t)=>xy(e,t,n=>!$_(n),void 0),S_=(e,t,n)=>xy(e,t,()=>!0,n),x_=(e,t)=>xy(e,t,$_,t.generation).groups,__=e=>{let t=new Map;for(let n of e)for(let{key:r}of n.dispatches)t.set(r,(t.get(r)??0)+1);return[...t].sort(([n],[r])=>n<r?-1:n>r?1:0).map(([n,r])=>({key:n,dispatchCount:r}))},A_=(e,t,n,r)=>{e.forEach((o,a)=>R_(o,a,t,n,r))},_y=(e,t,n,r)=>{let o=a=>{for(let s=a;s<e.length;s+=1){R_(e[s],s,t,n,r);let i=n.backpressure();if(i!==void 0)return i.then(()=>o(s+1))}};return o(0)},R_=(e,t,n,r,o)=>{o?.onStep(e);let a=n[t],s=o?.groups[t];e.dispatches.forEach((i,d)=>{let c=a[d]??s?.[d];if(c===void 0)throw new w(`dispatch '${i.key}': the bind group that binds objects owned by the GenerationContext is not baked (bind groups that bind state are baked separately, on the context side \u2014 reached the baked path without the context-side baking)`);NN(r,i,c,IN(i,o?.encoding))})};var P_=(e,t)=>e<=8&&t<=1024,E_=(e,t)=>"attention_state_stats_pv:v2:f32:wg16x16"+Gt(e,t),O_=(e,t)=>`// karume attention_state_stats_pv (states-form O = P @ V, f32, KV-parallel reduction${e?", sliding window":""}${t?", GQA":""})
${Gr}
${Mt}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> s: array<f32>;
@group(0) @binding(3) var<storage, read> ins_v: array<f32>;
@group(0) @binding(4) var<storage, read> slot_v: array<f32>;
@group(0) @binding(5) var<storage, read_write> out: array<f32>;
@group(0) @binding(6) var<uniform> lengths: Lengths;

${dn(e)}

${mr(e)}

${Bn()}

${Ie}
${Tt}

var<workgroup> scratch: array<f32, ${J*Nt}>;

@compute @workgroup_size(${J}, ${Nt})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>,
) {
  let d = wid.x * ${J}u + lid.x;
  let local_row = wid.y;
  let lane = lid.y;
  let z = wid.z;
  let in_depth = d < params.depth;
  let at = (z * params.chunk_rows + params.row_offset + local_row) * params.depth + d;
  // Pad rows (row \u2265 Q) do not scan live and are exactly 0 (the same contract as \u2462). The local row is
  // workgroup-uniform, so returning before the barrier is allowed
  if (local_row >= effective_rows(lengths.query)) {
    if (lane == 0u && in_depth) {
      out[at] = 0.0;
    }
    return;
  }
  let past = lengths.past;
  let live = live_columns(past, lengths.query);
  let base_col = column_base(past);
  let kv_plane = ${gr(t)};
  let s_row = z * params.rows_block + local_row;
  let s_base = s_row * params.col_cap;
  // Row statistics use the same indices and summation order as the original 256 lanes. A mapping
  // separate from the PV KV lanes.
  let flat = lid.y * 16u + lid.x;
  let neg_inf = bitcast<f32>(params.neg_inf);
  var hi = neg_inf;
  for (var i = flat; i < live; i = i + 256u) {
    hi = nan_max(hi, s[s_base + i]);
  }
  scratch[flat] = hi;
  workgroupBarrier();
  for (var step = 128u; step > 0u; step = step / 2u) {
    if (flat < step) {
      scratch[flat] = nan_max(scratch[flat], scratch[flat + step]);
    }
    workgroupBarrier();
  }
  let maximum = scratch[0u];
  workgroupBarrier();
  var sum = 0.0;
  if (maximum != neg_inf) {
    for (var i = flat; i < live; i = i + 256u) {
      sum = sum + exp(s[s_base + i] - maximum);
    }
  }
  scratch[flat] = sum;
  workgroupBarrier();
  for (var step = 128u; step > 0u; step = step / 2u) {
    if (flat < step) {
      scratch[flat] = scratch[flat] + scratch[flat + step];
    }
    workgroupBarrier();
  }
  var amax = 0.0;
  var inv = 0.0;
  if (maximum != neg_inf) {
    amax = maximum;
    inv = 1.0 / scratch[0u];
  }
  // Reuse scratch for the PV partial sums only after the denominator has been read.
  workgroupBarrier();
  // Per-lane partial sum (ascending col, stride KV_LANES). A lane whose d is out of range does not
  // scan and contributes 0 (it does not return, so that it takes part in the barrier)
  var acc = 0.0;
  if (in_depth) {
${hg()}
  }
  scratch[lane * ${J}u + lid.x] = acc;
  workgroupBarrier();
  // Fixed-order tree reduction (stride 8 \u2192 4 \u2192 2 \u2192 1) \u2014 the basis of determinism
  var stride = ${Nt/2}u;
  while (stride > 0u) {
    if (lane < stride) {
      let mine = lane * ${J}u + lid.x;
      scratch[mine] = scratch[mine] + scratch[(lane + stride) * ${J}u + lid.x];
    }
    workgroupBarrier();
    stride = stride / 2u;
  }
  if (lane == 0u && in_depth) {
    out[at] = scratch[lid.x];
  }
}
`;var Dp=(e,t)=>e==="parallel-fused"&&t==="f32",yc=(e,t,n)=>{let{batchHeads:r,chunkRows:o,capacity:a}=e,s=e.window??0,i=On(s)?s-1+o:a,d=e.fuseStatsPv===!0&&P_(o,i),c=d?0:fr*4,l=r*Math.max(i*4,c),u=Hs(o,l,t,n).map(p=>({offset:p.offset,rows:p.rows,scoreBytes:r*p.rows*i*4,statsBytes:r*p.rows*c}));return{colCap:i,fusedStatsPv:d,blocks:u}};var Dn=256,Fp=2,LN=e=>e?":mask":"",B_=e=>e?":gqa":"",C_=(e,t)=>t?`:rw${e}`:"",DN=e=>e?":band":"",T_=(e,t="f32",n="f32",r=!1,o=!1,a=!1,s,i=!1)=>`attention_qk:v1:f32:${Mr(e,void 0,s,Cn("attention_qk",e,t))}${ys(t)}${ga(n)}${LN(r)}${B_(o)}${C_("a",a)}${DN(i)}`,I_=(e,t="f32",n="f32",r=!1,o=!1,a)=>`attention_pv:v1:f32:${Mr(e,void 0,a,Cn("attention_pv",e,t))}${ys(t)}${ga(n)}${B_(r)}${C_("c",o)}`,Ay=32,N_=e=>{let t=Math.ceil(e/Dn);return t<=Ay?t:void 0},Ry=(e="f32",t="f32",n)=>`attention_stats:v2:f32:lastdim:safe:wg${Dn}${ys(e)}${ga(t)}${n===void 0?"":`:rc${n}`}`,yV=Ry(),G_=(e,t="f32",n="f32",r=!1,o=!1,a=!1,s,i=!1)=>ft({op:"attention_qk",v4:e,compute:t,score:n,mask:r,gqa:o,rowWindow:a,geometry:s,band:i}),M_=(e,t="f32",n="f32",r=!1,o=!1,a)=>ft({op:"attention_pv",v4:e,compute:t,score:n,gqa:r,rowWindow:o,geometry:a}),Py=(e="f32",t="f32",n)=>{let r=e==="f16";ha("attention_stats",t,!0,r);let o=c=>r?`f32(s[${c}])`:p$("s",t,c),a=n===void 0?[]:Array.from({length:n},(c,l)=>l),s=n===void 0?"":`${a.map(c=>`  let i${c} = lid${c===0?"":` + ${c*Dn}u`};`).join(`
`)}
`,i=n===void 0?`    var i = lid;
    while (i < dim) {
      hi = nan_max(hi, ${o("base + i")});
      i = i + ${Dn}u;
    }`:a.map(c=>`    var c${c} = 0.0;
    if (i${c} < dim) {
      c${c} = ${o(`base + i${c}`)};
      hi = nan_max(hi, c${c});
    }`).join(`
`),d=n===void 0?`    var j = lid;
    while (j < dim) {
      acc = acc + exp(${o("base + j")} - amax);
      j = j + ${Dn}u;
    }`:a.map(c=>`    if (i${c} < dim) {
      acc = acc + exp(c${c} - amax);
    }`).join(`
`);return`// karume attention_stats (per-row m = amax(S) and inv = 1/\u03A3exp(S - m), f32${r?", S in f16 storage":""}${_o(t)}${n===void 0?"":`, S read once and held in registers (${n} elements per thread)`})${r?`
enable f16;`:""}
struct Params {
  rows: u32,
  dim: u32,
  neg_inf: u32,
}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> s: array<${Ao(t,r?"f16":"f32")}>;
@group(0) @binding(2) var<storage, read_write> stats: array<f32>;
${u$("s",t)}
${Ie}

${Tt}

var<workgroup> scratch: array<f32, ${Dn}>;

@compute @workgroup_size(${Dn})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid3: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let lid = lid3.x;
  let dim = params.dim;
  let neg_inf = bitcast<f32>(params.neg_inf);
${s}  var row = wid.x;
  while (row < params.rows) {
    let base = row * dim;

    // \u2460 Row maximum (the subtracted term of safe-softmax \u2014 identity is -inf)
    var hi = neg_inf;
${i}
    scratch[lid] = hi;
    workgroupBarrier();
    var stride = ${Dn/2}u;
    while (stride > 0u) {
      if (lid < stride) {
        scratch[lid] = nan_max(scratch[lid], scratch[lid + stride]);
      }
      workgroupBarrier();
      stride = stride / 2u;
    }
    let row_max = scratch[0u];
    // A row with every element -inf (no key visible) \u2014 make the subtracted term 0 so no NaN is
    // produced (same form as safe_softmax)
    let empty = row_max == neg_inf;
    let amax = select(row_max, 0.0, empty);
    // Make sure scratch has been read before \u2461 overwrites it
    workgroupBarrier();

    // \u2461 \u03A3 exp(S - amax) (the largest element gives exp(0) = 1, so the denominator is at least 1)
    var acc = 0.0;
${d}
    scratch[lid] = acc;
    workgroupBarrier();
    var stride2 = ${Dn/2}u;
    while (stride2 > 0u) {
      if (lid < stride2) {
        scratch[lid] = scratch[lid] + scratch[lid + stride2];
      }
      workgroupBarrier();
      stride2 = stride2 / 2u;
    }
    // MUST: the reciprocal is built here (going back to a division in \u2462 would change the operation
    // versus softmax pass \u2462)
    let inv = 1.0 / scratch[0u];
    if (lid == 0u) {
      // An empty row is (0.0, 0.0) \u2014 \u2462 multiplies exp(S - 0) = exp(-inf) = 0 by inv = 0, so the
      // output is exactly 0
      stats[row * ${Fp}u] = amax;
      stats[row * ${Fp}u + 1u] = select(inv, 0.0, empty);
    }
    // Make sure scratch[0] has been read before the next row overwrites scratch[lid]
    workgroupBarrier();
    row = row + nwg.x;
  }
}
`},bV=Py(),L_=(e,t)=>{if(E(e,{kv_repeat:t}),t<1)throw new $(`${e}: kv_repeat must be a positive integer (${t})`)},D_=(e,t,n,r,o,a,s)=>{if(!Number.isFinite(Math.fround(r)))throw new $(`attention_qk params: scale must be a finite number as f32 (${r})`);o!==void 0&&L_("attention_qk params",o),a!==void 0&&Ro("attention_qk row window params",e,a);let i=Ce("attention_qk",e,t,n),d=[];if(o!==void 0&&d.push(o),a!==void 0&&d.push(a.offset,a.rowsFull),s!==void 0&&d.push(FN(s,a?.rowsFull??e,t),Sp),d.length===0)return new Float32Array(i.buffer)[3]=r,i;let c=new Uint32Array(Math.ceil((4+d.length)/4)*4);return c.set(i.subarray(0,3)),new Float32Array(c.buffer)[3]=r,c.set(d,4),c},FN=(e,t,n)=>{if(!Number.isSafeInteger(e)||e<0)throw new $(`attention_qk params: band must be a non-negative integer (${e})`);let r=Math.min(e,Math.max(t,n));return E("attention_qk band params",{"M + band":t+r,"N + band":n+r}),r},F_=(e,t,n,r,o)=>{r!==void 0&&L_("attention_pv params",r),o!==void 0&&Ro("attention_pv row window params",e,o);let a=Ce("attention_pv",e,t,n);if(o===void 0)return r!==void 0&&(a[3]=r),a;let s=new Uint32Array(8);s.set(a.subarray(0,3)),r!==void 0&&(s[3]=r);let i=r===void 0?3:4;return s[i]=o.offset,s[i+1]=o.rowsFull,s},W_=(e,t,n)=>{if(E("attention_stats params",{rows:e,dim:t}),Re("attention_stats params",{dim:t},Dn),t<1)throw new $(`attention_stats params: dim must be a positive integer (${t})`);if(n!==void 0){if(!Number.isInteger(n))throw new $(`attention_stats params: regCache ${n} is not an integer`);if(n>Ay)throw new $(`attention_stats params: regCache ${n} exceeds the limit ${Ay}`);let o=n*Dn;if(t>o)throw new $(`attention_stats params: dim ${t} exceeds the range ${o} covered by the regcache variant (${n} \xD7 ${Dn})`)}let r=new Uint32Array(4);return r[0]=e,r[1]=t,r[2]=Sp,r};var WN=(e,t)=>{let{chunkRows:n,sliding:r,kvRepeat:o,depth:a,where:s}=e;if(e.reduce!=="sequential"&&w2(n)){let i=k2(r,o,a,n);return i<=1?{id:"qk-parallel"}:($2(i,o,s),{id:"qk-folded",heads:i})}return x2(n)?{id:"qk-tiled",bidirectional:t}:{id:"qk-sequential"}},UN=({fusedStatsPv:e,chunkRows:t,reduce:n})=>e?{id:"stats-pv-fused"}:E2(t)?{id:"pv-tiled"}:{id:n!=="sequential"?"pv-parallel":"pv-sequential"},jN=e=>{let t=e.sliding&&e.bidirectionalRows,n=WN(e,t);return t&&n.id!=="qk-tiled"?{refusal:`${e.where}: generation.bidirectionalRows needs a plan of at least 16 rows (this one has ${e.chunkRows})`}:{choice:{qk:n,pv:UN(e)}}},U_=e=>{let t=jN(e);if("refusal"in t)throw new w(t.refusal);return t.choice};var mn=32,Wp=8,bc=mn+1,Ey=`transpose_tiled:v1:f32:t${mn}x${bc}:wg${mn}x${Wp}`,j_=`// karume transpose_tiled (f32 [batch, s, c] \u2192 [batch, c, s] through a ${mn}\xD7${bc} workgroup tile)
struct Params {
  s: u32,
  c: u32,
}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> src: array<f32>;
@group(0) @binding(2) var<storage, read_write> dst: array<f32>;

var<workgroup> tile: array<f32, ${mn*bc}>;

@compute @workgroup_size(${mn}, ${Wp})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>,
) {
  let c0 = wid.x * ${mn}u;
  let s0 = wid.y * ${mn}u;
  let plane = wid.z * params.s * params.c;
  // Load: lane x walks c (a coalesced read of one source row), y steps through the block's rows
  for (var r = lid.y; r < ${mn}u; r = r + ${Wp}u) {
    let s = s0 + r;
    let c = c0 + lid.x;
    if (s < params.s && c < params.c) {
      tile[r * ${bc}u + lid.x] = src[plane + s * params.c + c];
    }
  }
  workgroupBarrier();
  // Store: lane x walks s (a coalesced write of one destination row)
  for (var r = lid.y; r < ${mn}u; r = r + ${Wp}u) {
    let c = c0 + r;
    let s = s0 + lid.x;
    if (s < params.s && c < params.c) {
      dst[plane + c * params.s + s] = tile[lid.x * ${bc}u + r];
    }
  }
}
`,z_=(e,t)=>{E("transpose_tiled params",{s:e,c:t,plane:e*t});let n=new Uint32Array(4);return n[0]=e,n[1]=t,n};var wc=256,q_=(e,t="f32")=>`state_append:v1:f32:wg${wc}${Gt(e,!1)}${Pn(t)}`,K_=(e,t="f32")=>(En("state_append",e,t),`// karume state_append (this step's k / v into the state slot, f32${e?", ring write of the sliding window":""}${t==="f16"?", KV in f16 storage, written a word at a time":""})
struct Params {
  kv_planes: u32,
  chunk_rows: u32,
  depth: u32,
  capacity: u32,
  window: u32,
}
${Mt}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> x: array<${Kt(t)}>;
@group(0) @binding(2) var<storage, read_write> slot: array<${Kt(t)}>;
@group(0) @binding(3) var<uniform> lengths: Lengths;

${dn(e)}
${t==="f16"?`
${h2()}
`:""}
@compute @workgroup_size(${wc})
fn main(
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let past = lengths.past;
  let query = lengths.query;
${t==="f16"?`  // Total work is **B\xB7Hkv\xB7Q\xB7D/2** words (pad rows are not in the index space = not written). One
  // invocation owns one word, because writing half a word is a read-modify-write that races
  let words = params.depth / 2u;
  let total = params.kv_planes * query * words;
  let stride = nwg.x * ${wc}u;
  var i = gid.x;
  while (i < total) {
    let w = i % words;
    let rest = i / words;
    let row = rest % query;
    let kv_plane = rest / query;
    let src = (kv_plane * params.chunk_rows + row) * params.depth + w * 2u;
    let dst = (kv_plane * params.capacity + slot_row(past + row)) * words + w;
    slot[dst] = f16_bits(x[src]) | (f16_bits(x[src + 1u]) << 16u);
    i = i + stride;
  }
}
`:`  // Total work is **B\xB7Hkv\xB7Q\xB7D** (pad rows are not in the index space = not written)
  let total = params.kv_planes * query * params.depth;
  let stride = nwg.x * ${wc}u;
  var i = gid.x;
  while (i < total) {
    let d = i % params.depth;
    let rest = i / params.depth;
    let row = rest % query;
    let kv_plane = rest / query;
    let src = (kv_plane * params.chunk_rows + row) * params.depth + d;
    let dst = (kv_plane * params.capacity + slot_row(past + row)) * params.depth + d;
${e?`    // With Q > C the ring wraps and several logical rows map to the same physical row. **Only
    // the last logical row** writes (letting every row write in parallel makes the winner
    // implementation-dependent = silent nondeterminism). The modulus is **capacity**, as in
    // slot_row (cutting by window would, when C > W, silently skip rows that alias nothing)
    if (row + params.capacity >= query) {
      slot[dst] = x[src];
    }`:"    slot[dst] = x[src];"}
    i = i + stride;
  }
}
`}`),V_=(e,t="f32")=>{let{kvPlanes:n,chunkRows:r,depth:o,capacity:a,window:s}=e;if(Ql("state_append params",o,t),E("state_append params",{kv_planes:n,chunk_rows:r,depth:o,capacity:a,window:s}),n<1||r<1||o<1||a<1)throw new $(`state_append params: kv_planes / chunk_rows / depth / capacity must be positive integers (${n} / ${r} / ${o} / ${a})`);if(s>a)throw new $(`state_append params: window ${s} exceeds capacity ${a}`);let i=new Uint32Array(8);return i[0]=n,i[1]=r,i[2]=o,i[3]=a,i[4]=s,i},H_=(e,t,n,r)=>{let{kvPlanes:o,depth:a}=e;if(E(r,{kv_planes:o,depth:a,query:t}),o<1||a<1||t<1)throw new $(`${r}: kv_planes / depth / query must be positive integers (${o} / ${a} / ${t})`);let s=o*t*a;return E(r,{"kv_planes * query * depth":s}),[X(s,wc,n),1,1]};var nr=j.STORAGE|j.COPY_DST,q=j.UNIFORM|j.COPY_DST;var $c=(e,t,n)=>{let{batch:r,rows:o,cols:a,scoreBytes:s}=e,i=Fp*4,d=r*Math.max(a*s,i);return Hs(o,d,t,n).map(c=>({offset:c.offset,rows:c.rows,scoreBytes:r*c.rows*a*s,statsBytes:r*c.rows*i}))},zN=2**40,Oy=(e,t)=>{let n=t.batch*t.cols*t.depth*2*Mn,r=Math.max(1,Math.floor(zN/n))*Mn,o=[];for(let a=0;a<e;a+=r)o.push({offset:a,rows:Math.min(r,e-a)});return o},By=(e,t)=>e==="f16"?2:l$(t.score),Cy=(e,t)=>{let{batch:n,cols:r,depth:o}=e,a=t==="tiled"?U0(r):W0(r);return{qk:Y_(e),pv:{vt:Math.max(4,n*o*r*4),vq:Math.max(4,n*o*a*N),vs:Math.max(4,n*o*4)}}},Y_=e=>{let{batch:t,rows:n,cols:r,depth:o}=e;return{qq:Math.max(4,t*n*o),qs:Math.max(4,t*n*4),kq:Math.max(4,t*r*o),ks:Math.max(4,t*r*4)}},Q_=[0,2,1,3],X_=e=>Q_.map(t=>e[t]),Ty=e=>[e?.q===!0,e?.k===!0,e?.v===!0],Iy=(e,t)=>{let[n,r,o]=Ty(t).map((a,s)=>a?X_(e[s]):e[s]);return[n,r,o]},Ny=(e,t,n,r)=>{if(e?.o===!0&&t.online===void 0)throw new w(`${r}: carries a token-major O (the absorbed output permute \u2014 perf-ledger F-3 A4) on a route other than the online kernel (\u2460QK ${t.qk} / \u2462PV ${t.pv} / S ${t.score}); only the online kernel stores O token-major (fusion.ts absorbs the permute only there)`);let[o,a,s]=Ty(e),i=(d,c)=>d?Math.max(4,L(c)*4):void 0;return{q:i(o&&t.qk!=="i8a8",n[0]),k:i(a&&t.qk!=="i8a8",n[1]),v:i(s&&t.pv!=="i8a8",n[2])}},qN=async(e,t,n,r,o)=>{let a={dtype:"f32"},s=Id(a),{pipeline:i,layout:d,roles:c}=await e.state.cache.get(s,Nd(a)),l=X_(o);t.dispatch({key:s,pipeline:i,layout:d,roles:c,params:e.writeParams(Md(l,Gd(o,Q_),0),nr),bindings:[{binding:1,source:n},{binding:2,source:r}],workgroups:[X(L(l),Wo,e.state.gpu.limits.maxComputeWorkgroupsPerDimension),1,1]})},vc=(e,t,n)=>{let{heads:r,kvHeads:o,depth:a,cols:s}=t,{i8a8:i,mask:d,band:c,route:l}=n;if(d&&i)return`${e}: attention with an additive mask cannot be combined with attentionCompute 'a8' (the i8a8 variant of \u2460QK has no mask epilogue \u2014 set attentionCompute to 'f32' or 'f16')`;if(c&&i)return`${e}: attention with attrs.band cannot be combined with attentionCompute 'a8' (neither the i8a8 variant of \u2460QK nor the online kernel has the band predicate \u2014 set attentionCompute to 'f32' or 'f16')`;let u=r===void 0||o===void 0?1:r/o;if(u>1&&i)return`${e}: GQA (H=${r} / Hkv=${o} \u2192 r=${u}) \xD7 i8a8 is not supported (support planned \u2014 set attentionCompute to 'f32' or 'f16')`;if(a!==void 0&&l.qk==="i8a8"&&a>gt)return`${e}: D=${a} exceeds the i32 reduction guard ${gt} of the i8a8 path (set attentionCompute to 'f32')`;if(s!==void 0&&l.pv==="i8a8"&&s>gt)return`${e}: N=${s} exceeds the i32 reduction guard ${gt} of the i8a8 path (set attentionCompute to 'f32')`},Zs=(e,t,n)=>{if(n.attentionCompute!=="f32")return t==="states"?`${e}: states-form attention cannot be combined with attentionCompute '${n.attentionCompute}' (only the separate f32 kernel family)`:`${e}: readonly attention cannot be combined with attentionCompute '${n.attentionCompute}' (only the separate f32 kernel family)`;if(n.attentionScoreStorage!=="f32")return`${e}: ${t==="states"?"states-form attention":"readonly attention"} cannot be combined with attentionScoreStorage '${n.attentionScoreStorage}' (S is stored as f32 only)`},Z_=async(e,t,n,r,o,a)=>{let s=Ty(a),[i,d,c]=Iy(t.inputShapes,a),l=i[0]*i[1],u=i[2],p=d[2],f=i[3],m=Ba(t.node.attrs,`nodes (${t.node.op})`),g=e.state.gpu.limits.maxComputeWorkgroupsPerDimension,y=`attention [${i.join(",")}] \xD7 [${d.join(",")}] \xD7 [${c.join(",")}]`,h=d[1],b=i[1]/h,k=b>1,x=e.state.attentionCompute==="f16"?"f16":"f32",v=zs(e.state,f,p,e.state.attentionDevice),S=v.route,_=n[3],A=Hn(t.node.attrs,y),P=e.state.requestedSeats,C=vc(y,{heads:i[1],kvHeads:h,depth:f,cols:p},{i8a8:P.attentionCompute==="a8",mask:_!==void 0,band:A!==void 0,route:Ko(P,f,p,e.state.attentionDevice)});if(C!==void 0)throw new w(C);v.onlineFallback==="device"&&e.state.gpu[B].warnOnce(K0,fp(f,e.state.attentionDevice,e.state.gpu.features.has("subgroups")));let G=Ny(a,S,t.inputShapes,y),M={q:s[0]&&G.q===void 0,k:s[1]&&G.k===void 0,v:s[2]&&G.v===void 0,heads:i[1],where:y};if(S.online!==void 0){await QN(e,o,n,r[0],{batch:l,rows:u,cols:p,depth:f},{scale:m,reduce:S.online,keyWords:S.keyWords,where:y,output:a?.o===!0?"bshd":"bhsd"},M);return}let O=S.score,I=[G.q,G.k,G.v].map((me,nt)=>me===void 0?void 0:{byteLength:me,source:n[nt],slot:nt}),U=[];for(let me of I){if(me===void 0){U.push(void 0);continue}let nt=o.allocTemp(me.byteLength);await qN(e,o,me.source,nt,t.inputShapes[me.slot]),U.push(nt)}let ee=n.map((me,nt)=>U[nt]??me),he=By(e.state.attentionCompute,S),ye=$c({batch:l,rows:u,cols:p,scoreBytes:he},tr(e.state.gpu.limits.maxStorageBufferBindingSize,e.state.attentionRowBlockMaxBytes),e.state.rowBlockSplit),W=ye.length>1,V=e.state.geometryProfile.attention.qk,te=e.state.geometryProfile.attention.pv,ve=_!==void 0,Qe=A!==void 0,or=un(f,p),Ae=T_(or,x,O,ve,k,W,V,Qe),ne=S.qk==="i8a8"?await KN(e,o,n,O,{batch:l,rows:u,cols:p,depth:f},W,M):{kind:"dense",key:Ae,...await e.state.cache.get(Ae,G_(or,x,O,ve,k,W,V,Qe))},tt=un(p,f),dt=I_(tt,x,O,k,W,te),ie=S.pv==="i8a8"?await VN(e,o,n,O,{batch:l,rows:u,cols:p,depth:f},W,M):{kind:"dense",key:dt,...await e.state.cache.get(dt,M_(tt,x,O,k,W,te))},Oe=N_(p),Xa=Ry(x,O,Oe),yi=await e.state.cache.get(Xa,Py(x,O,Oe));for(let me of ye){let nt=o.allocTemp(me.scoreBytes),ao=o.allocTemp(me.statsBytes),be=W?{offset:me.offset,rowsFull:u}:void 0;ne.kind==="i8a8"?o.dispatch({key:ne.key,pipeline:ne.pipeline,layout:ne.layout,roles:ne.roles,params:e.writeParams(ip(me.rows,p,f,m,be),q),bindings:[{binding:1,source:ne.qq},{binding:2,source:ne.kq},{binding:3,source:nt},{binding:ec,source:ne.qs},{binding:tc,source:ne.ks}],workgroups:[D(p,de(ne.geometry),g,`${y} \u2460QK i8a8`),D(me.rows,pe(ne.geometry),g,`${y} \u2460QK i8a8`),D(l,1,g,`${y} \u2460QK i8a8`)]}):o.dispatch({key:ne.key,pipeline:ne.pipeline,layout:ne.layout,roles:ne.roles,params:e.writeParams(D_(me.rows,p,f,m,k?b:void 0,be,A),q),bindings:[{binding:1,source:ee[0]},{binding:2,source:ee[1]},{binding:3,source:nt},..._===void 0?[]:[{binding:xg,source:_}]],workgroups:[D(p,Q(V),g,`${y} \u2460QK`),D(me.rows,Y(V),g,`${y} \u2460QK`),D(l,1,g,`${y} \u2460QK`)]}),o.dispatch({key:Xa,pipeline:yi.pipeline,layout:yi.layout,roles:yi.roles,params:e.writeParams(W_(l*me.rows,p,Oe),q),bindings:[{binding:1,source:nt},{binding:2,source:ao}],workgroups:[X(l*me.rows,1,g),1,1]}),ie.kind==="i8a8"?o.dispatch({key:ie.key,pipeline:ie.pipeline,layout:ie.layout,roles:ie.roles,params:e.writeParams(lp(me.rows,f,p,be),q),bindings:[{binding:1,source:nt},{binding:2,source:ie.vq},{binding:3,source:ao},{binding:4,source:r[0]},{binding:nc,source:ie.vs}],workgroups:[D(f,de(ie.geometry),g,`${y} \u2462PV i8a8`),D(me.rows,pe(ie.geometry),g,`${y} \u2462PV i8a8`),D(l,1,g,`${y} \u2462PV i8a8`)]}):o.dispatch({key:ie.key,pipeline:ie.pipeline,layout:ie.layout,roles:ie.roles,params:e.writeParams(F_(me.rows,f,p,k?b:void 0,be),q),bindings:[{binding:1,source:nt},{binding:2,source:ee[2]},{binding:3,source:ao},{binding:4,source:r[0]}],workgroups:[D(f,Q(te),g,`${y} \u2462PV`),D(me.rows,Y(te),g,`${y} \u2462PV`),D(l,1,g,`${y} \u2462PV`)]}),o.releaseTemp(ao),o.releaseTemp(nt)}ie.kind==="i8a8"&&(o.releaseTemp(ie.vs),o.releaseTemp(ie.vq),o.releaseTemp(ie.vt)),ne.kind==="i8a8"&&(o.releaseTemp(ne.ks),o.releaseTemp(ne.kq),o.releaseTemp(ne.qs),o.releaseTemp(ne.qq));for(let me of[...U].reverse())me!==void 0&&o.releaseTemp(me)},kc=(e,t,n,r)=>{let o=e.node.states[t];if(o===void 0)throw new w(`${r}: no '${t}' in the states field`);let a=n.shapes.get(o);if(a===void 0)throw new w(`${r}: state slot '${o}' has no resolved capacity (a node that references state cannot be built for a run without a GenerationContext)`);return{name:o,shape:a}},J_=async(e,t,n,r,o,a)=>{let[s,i]=t.inputShapes,d=`attention (states) [${s.join(",")}] \xD7 [${i.join(",")}]`,[c,l,u,p]=s,f=l/i[1],m=f>1,g=kc(t,"k",a,d),y=kc(t,"v",a,d),h=g.shape[2],b=Wt(t.node.attrs,d)??0,k=On(b),x=Rn(e.state.fullStateStorage,k),v=Ba(t.node.attrs,d),S=Zs(d,"states",e.state.requestedSeats);if(S!==void 0)throw new w(S);a.chunkRows.add(u),k||(a.fullCapacities.set(g.name,h),a.fullCapacities.set(y.name,h));let _=e.state.gpu.limits.maxComputeWorkgroupsPerDimension,A=c*l,{colCap:P,fusedStatsPv:C,blocks:G}=yc({batchHeads:A,chunkRows:u,capacity:h,window:b,fuseStatsPv:Dp(e.state.stateAttentionReduce,x)},tr(e.state.gpu.limits.maxStorageBufferBindingSize,e.state.attentionRowBlockMaxBytes),e.state.rowBlockSplit),{qk:M,pv:O}=U_({where:d,chunkRows:u,depth:p,kvRepeat:f,sliding:k,reduce:e.state.stateAttentionReduce,fusedStatsPv:C,bidirectionalRows:a.bidirectional}),I=M.id==="qk-folded"?v2(M.heads,x):M.id==="qk-parallel"?b2(k,m,x):M.id==="qk-tiled"?S2(k,m,u,x,M.bidirectional):y2(k,m,x),U=_2(k),ee=O.id==="stats-pv-fused"?E_(k,m):O.id==="pv-tiled"?P2(k,m,u,x):O.id==="pv-parallel"?R2(k,m,x):A2(k,m,x),he=await e.state.cache.get(I,M.id==="qk-folded"?D2(M.heads,x):M.id==="qk-parallel"?L2(k,m,x):M.id==="qk-tiled"?x$(k,m,u,x,M.bidirectional):M2(k,m,x)),ye=C?void 0:await e.state.cache.get(U,W2(k)),W=await e.state.cache.get(ee,O.id==="stats-pv-fused"?O_(k,m):O.id==="pv-tiled"?_$(k,m,u,x):O.id==="pv-parallel"?z2(k,m,x):U2(k,m,x));for(let V of G){let te={rowsBlock:V.rows,rowOffset:V.offset,chunkRows:u,depth:p,kvRepeat:f,window:b,capacity:h,colCap:P,scale:v},ve,Qe=()=>ve??=e.writeParams(bg(te),q),or=M.id==="qk-tiled"?e.writeParams(q2(te),q):Qe(),Ae=O.id==="pv-tiled"?e.writeParams(K2(te),q):Qe(),ne={batchHeads:A,rowsBlock:V.rows,rowOffset:V.offset,depth:p,window:b},tt=o.allocTemp(V.scoreBytes),dt=C?void 0:o.allocTemp(V.statsBytes);o.dispatch({key:I,pipeline:he.pipeline,layout:he.layout,roles:he.roles,params:or,bindings:[{binding:1,source:n[0]},{binding:2,source:n[1]},{binding:3,source:{kind:"state",name:g.name}},{binding:4,source:tt},{binding:5,source:{kind:"lengths"}}],workgroups:(ie,Oe)=>M.id==="qk-folded"?Q2(ne,M.heads,ie,Oe,_,`${d} \u2460QK`):M.id==="qk-parallel"?Y2(ne,ie,Oe,_,`${d} \u2460QK`):M.id==="qk-tiled"?X2(ne,u,ie,Oe,_,`${d} \u2460QK`):H2(ne,ie,Oe,_,`${d} \u2460QK`)}),ye!==void 0&&dt!==void 0&&o.dispatch({key:U,pipeline:ye.pipeline,layout:ye.layout,roles:ye.roles,params:e.writeParams(wg(A,V.rows,V.offset,P,b),q),bindings:[{binding:1,source:tt},{binding:2,source:dt},{binding:3,source:{kind:"lengths"}}],workgroups:(ie,Oe)=>Z2(ne,Oe,_,`${d} \u2461stats`)}),o.dispatch({key:ee,pipeline:W.pipeline,layout:W.layout,roles:W.roles,params:Ae,bindings:[{binding:1,source:tt},...dt===void 0?[]:[{binding:2,source:dt}],{binding:3,source:n[2]},{binding:4,source:{kind:"state",name:y.name}},{binding:5,source:r[0]},{binding:6,source:{kind:"lengths"}}],workgroups:O.id==="pv-tiled"?e$(ne,u,_,`${d} \u2462PV`):O.id==="pv-sequential"?J2(ne,_,`${d} \u2462PV`):kg(ne,_,`${d} \u2462PV`)}),dt!==void 0&&o.releaseTemp(dt),o.releaseTemp(tt)}},e3=async(e,t,n,r,o,a)=>{let s=t.inputShapes[0],i=`attention (readonly) [${s.join(",")}]`,[d,c,,l]=s,u=kc(t,"k",a,i),p=kc(t,"v",a,i),f=u.shape[2],m=c/u.shape[1],g=m>1,y=Wt(t.node.attrs,i)??0,h=On(y),b=Rn(e.state.fullStateStorage,h),k=Ba(t.node.attrs,i),x=Zs(i,"readonly",e.state.requestedSeats);if(x!==void 0)throw new w(x);let v=e.state.gpu.limits.maxComputeWorkgroupsPerDimension,S=d*c,{colCap:_,blocks:A}=yc({batchHeads:S,chunkRows:1,capacity:f,window:y},tr(e.state.gpu.limits.maxStorageBufferBindingSize,e.state.attentionRowBlockMaxBytes),e.state.rowBlockSplit),P=t$(h,g,b),C=n$(h),G=r$(h,g,b),M=await e.state.cache.get(P,o$(h,g,b)),O=await e.state.cache.get(C,a$(h)),I=await e.state.cache.get(G,s$(h,g,b));for(let U of A){let ee={rowsBlock:U.rows,rowOffset:U.offset,chunkRows:1,depth:l,kvRepeat:m,window:y,capacity:f,colCap:_,scale:k},he=e.writeParams(bg(ee),q),ye={batchHeads:S,rowsBlock:U.rows,rowOffset:U.offset,depth:l,window:y},W=o.allocTemp(U.scoreBytes),V=o.allocTemp(U.statsBytes);o.dispatch({key:P,pipeline:M.pipeline,layout:M.layout,roles:M.roles,params:he,bindings:[{binding:1,source:n[0]},{binding:2,source:{kind:"state",name:u.name}},{binding:3,source:W},{binding:4,source:{kind:"lengths"}}],workgroups:te=>i$(ye,te,v,`${i} \u2460'QK(ro)`)}),o.dispatch({key:C,pipeline:O.pipeline,layout:O.layout,roles:O.roles,params:e.writeParams(wg(S,U.rows,U.offset,_,y),q),bindings:[{binding:1,source:W},{binding:2,source:V},{binding:3,source:{kind:"lengths"}}],workgroups:d$(ye,v,`${i} \u2461stats(ro)`)}),o.dispatch({key:G,pipeline:I.pipeline,layout:I.layout,roles:I.roles,params:he,bindings:[{binding:1,source:W},{binding:2,source:V},{binding:3,source:{kind:"state",name:p.name}},{binding:4,source:r[0]},{binding:5,source:{kind:"lengths"}}],workgroups:c$(ye,v,`${i} \u2462'PV(ro)`)}),o.releaseTemp(V),o.releaseTemp(W)}},t3=async(e,t,n,r,o)=>{let a=t.inputShapes[0],s=`state_append [${a.join(",")}]`,i=kc(t,"slot",o,s),d=i.shape[2],c=Wt(t.node.attrs,s)??0,l=On(c),u={kvPlanes:a[0]*a[1],chunkRows:a[2],depth:a[3],capacity:d,window:c};o.chunkRows.add(a[2]),l||o.fullCapacities.set(i.name,d);let p=Rn(e.state.fullStateStorage,l),f=q_(l,p),{pipeline:m,layout:g,roles:y}=await e.state.cache.get(f,K_(l,p)),h=e.state.gpu.limits.maxComputeWorkgroupsPerDimension;r.dispatch({key:f,pipeline:m,layout:g,roles:y,params:e.writeParams(V_(u,p),q),bindings:[{binding:1,source:n[0]},{binding:2,source:{kind:"state",name:i.name}},{binding:3,source:{kind:"lengths"}}],workgroups:(b,k)=>H_(p==="f16"?{...u,depth:u.depth/2}:u,k,h,s)})},KN=async(e,t,n,r,o,a,s)=>{let i=await n3(e,t,n,o,s),d=I0(o.cols),c=e.state.attentionI8a8Dot==="dp4a",l=e.state.geometryProfile.i8a8.attentionQk,u=ap(d,c,r,l,a),{pipeline:p,layout:f,roles:m}=await e.state.cache.get(u,sp(d,c,r,l,a));return{kind:"i8a8",key:u,pipeline:p,layout:f,roles:m,geometry:l,...i}},n3=async(e,t,n,r,o)=>{let{batch:a,rows:s,cols:i,depth:d}=r,c=e.state.gpu.limits.maxComputeWorkgroupsPerDimension,l=Y_(r),u=t.allocTemp(l.qq),p=t.allocTemp(l.qs),f=t.allocTemp(l.kq),m=t.allocTemp(l.ks),g=Da(d),y=async(h,b,k,x,v)=>{let S=v===void 0?Kd(g):U1(g),{pipeline:_,layout:A,roles:P}=await e.state.cache.get(S,v===void 0?Vd(g):j1(g));t.dispatch({key:S,pipeline:_,layout:A,roles:P,params:e.writeParams(v===void 0?zo(x,d):z1(x,d,v,o.heads),q),bindings:[{binding:1,source:h},{binding:2,source:b},{binding:3,source:k}],workgroups:[X(x,g.rowsPerGroup,c),1,1]})};return await y(n[0],u,p,a*s,o.q?s:void 0),await y(n[1],f,m,a*i,o.k?i:void 0),{qq:u,qs:p,kq:f,ks:m}},VN=async(e,t,n,r,o,a,s)=>{let i=await r3(e,t,n,o,s,"whole"),d=N0(o.depth),c=e.state.attentionI8a8Dot==="dp4a",l=e.state.geometryProfile.i8a8.attentionPv,u=dp(d,c,r,l,a),{pipeline:p,layout:f,roles:m}=await e.state.cache.get(u,cp(d,c,r,l,a));return{kind:"i8a8",key:u,pipeline:p,layout:f,roles:m,geometry:l,...i}},r3=async(e,t,n,r,o,a)=>{let{batch:s,cols:i,depth:d}=r,c=e.state.gpu.limits.maxComputeWorkgroupsPerDimension,l=Cy(r,a).pv,u=t.allocTemp(l.vt),p=t.allocTemp(l.vq),f=t.allocTemp(l.vs);if(o.v){let{pipeline:b,layout:k,roles:x}=await e.state.cache.get(Ey,j_),v=o.heads*d,S=`${o.where} V\u1D40 transpose`;t.dispatch({key:Ey,pipeline:b,layout:k,roles:x,params:e.writeParams(z_(i,v),q),bindings:[{binding:1,source:n[2]},{binding:2,source:u}],workgroups:[D(v,mn,c,S),D(i,mn,c,S),D(s/o.heads,1,c,S)]})}else await YN(e,t,n[2],u,r);let m=HN(s*d,i,a),{pipeline:g,layout:y,roles:h}=await e.state.cache.get(m.key,m.wgsl);return t.dispatch({key:m.key,pipeline:g,layout:y,roles:h,params:e.writeParams(m.params,q),bindings:[{binding:1,source:u},{binding:2,source:p},{binding:3,source:f}],workgroups:[X(s*d,m.geometry.rowsPerGroup,c),1,1]}),{vt:u,vq:p,vs:f}},HN=(e,t,n)=>{if(n==="tiled"){let o=Q1(t);return{geometry:o,key:X1(o),wgsl:Z1(o),params:J1(e,t)}}if(n!==Wa(t))throw new w(`attention V\u1D40 quantisation: N = ${t} takes the '${Wa(t)}' key axis, but its reader takes '${n}' (\u2462PV's i8a8 reads only 'whole')`);if(n==="whole"){let o=Da(t);return{geometry:o,key:Kd(o),wgsl:Vd(o),params:zo(e,t)}}let r=K1(t);return{geometry:r,key:V1(r),wgsl:H1(r),params:Y1(e,t)}},YN=async(e,t,n,r,o)=>{let{batch:a,cols:s,depth:i}=o,d=e.state.gpu.limits.maxComputeWorkgroupsPerDimension,c={dtype:"f32"},l=Id(c),{pipeline:u,layout:p,roles:f}=await e.state.cache.get(l,Nd(c));t.dispatch({key:l,pipeline:u,layout:p,roles:f,params:e.writeParams(Md([a,i,s],Gd([a,s,i],[0,2,1]),0),nr),bindings:[{binding:1,source:n},{binding:2,source:r}],workgroups:[X(a*i*s,Wo,d),1,1]})},QN=async(e,t,n,r,o,a,s)=>{let{batch:i,rows:d,cols:c,depth:l}=o,u=e.state.gpu.limits.maxComputeWorkgroupsPerDimension,p=`${a.where} online`,f=await n3(e,t,n,o,s),{keyWords:m}=a,g=await r3(e,t,n,o,s,m),y=e.state.attentionI8a8Dot==="dp4a",h=j0(y,l,a.reduce,a.output,m),{pipeline:b,layout:k,roles:x}=await e.state.cache.get(h,q0(y,l,a.reduce,a.output,m));for(let v of Oy(d,{batch:i,cols:c,depth:l}))t.dispatch({key:h,pipeline:b,layout:k,roles:x,params:e.writeParams(z0(d,c,v.offset,a.scale,m,a.output==="bshd"?s.heads:void 0),q),bindings:[{binding:1,source:f.qq},{binding:2,source:f.kq},{binding:3,source:g.vq},{binding:4,source:r},{binding:5,source:f.qs},{binding:6,source:f.ks},{binding:7,source:g.vs}],workgroups:[D(v.rows,Mn,u,p),D(i,1,u,p),1]});t.releaseTemp(g.vs),t.releaseTemp(g.vq),t.releaseTemp(g.vt),t.releaseTemp(f.ks),t.releaseTemp(f.kq),t.releaseTemp(f.qs),t.releaseTemp(f.qq)};var XN={exact:!0,reorder:!0},Gy=["linear","attention","rms_norm"],o3=(e,t)=>typeof e=="string"&&Object.hasOwn(XN,e)?void 0:`${t} ${_e(e)} must be "exact" or "reorder"`,i3=e=>{if(e===void 0)return;if(typeof e!="object"||e===null||Array.isArray(e))return`options.numerics must be an object { level?, ops? } (got ${_e(e)})`;let t={...e};for(let a of Object.keys(t))if(a!=="level"&&a!=="ops")return`options.numerics.${a} is not a field`;if(t.level!==void 0){let a=o3(t.level,"options.numerics.level");if(a!==void 0)return a}let n=t.ops;if(n===void 0)return;if(typeof n!="object"||n===null||Array.isArray(n))return`options.numerics.ops must be an object of op kind \u2192 level (got ${_e(n)})`;let r={...n},o=Gy;for(let[a,s]of Object.entries(r)){if(!o.includes(a))return`options.numerics.ops.${a} is not an op kind (${Gy.join(" / ")})`;if(s===void 0)continue;let i=o3(s,`options.numerics.ops.${a}`);if(i!==void 0)return i}},d3=e=>{let t=e?.level??"exact";return{linear:e?.ops?.linear??t,attention:e?.ops?.attention??t,rms_norm:e?.ops?.rms_norm??t}},a3=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),s3=(e,t)=>Object.keys(e).every(n=>t.includes(n)),c3=e=>{if(e===void 0||!a3(e)||!s3(e,["level","ops"]))return e;let{level:t,ops:n}=e,r=t===void 0?{}:{level:t};if(n===void 0)return r;if(!a3(n))return{...r,ops:n};if(!s3(n,Gy))return e;let{linear:o,attention:a,rms_norm:s}=n;return{...r,ops:{...o===void 0?{}:{linear:o},...a===void 0?{}:{attention:a},...s===void 0?{}:{rms_norm:s}}}};var l3=Object.freeze({}),u3=(e,t)=>{if(e===void 0)return;if(typeof e!="object"||e===null||Array.isArray(e))return`${t} must be an object { linearGemv?, linearGemvPlanes?, rmsNorm?, stateAttention? }`;let n={...e};for(let[r,o]of Object.entries(n))if(o!==void 0)if(r==="linearGemv"||r==="rmsNorm"){if(o!=="subgroup32")return`${t}.${r} must be "subgroup32" or omitted`}else if(r==="stateAttention"){if(o!=="parallel")return`${t}.stateAttention must be "parallel" or omitted`}else if(r==="linearGemvPlanes"){if(o!==!0)return`${t}.linearGemvPlanes must be true or omitted`}else return`${t}.${r} is not a field`},p3=e=>typeof e!="object"||e===null||Array.isArray(e)?e:{...e};var f3={f32:!0,a8:!0,f16:!0},m3={f32:!0,a8:!0},g3={f32:!0,f16:!0,a8:!0},h3={f32:!0,f16:!0,none:!0},y3={f32:!0,f16:!0},Sc=e=>Object.freeze(Object.keys(e).filter(t=>Object.hasOwn(e,t))),gn=Object.freeze({linearCompute:Sc(f3),convCompute:Sc(m3),attentionCompute:Sc(g3),attentionScoreStorage:Sc(h3),fullStateStorage:Sc(y3)});var ZN=(e,t,n,r,o)=>{let s=[["linearCompute",e,f3],["convCompute",t,m3],["attentionCompute",n,g3],["attentionScoreStorage",r,h3],["fullStateStorage",o,y3]].filter(([,i,d])=>typeof i!="string"||!Object.hasOwn(d,i)).map(([i,d,c])=>`  - ${i}: ${typeof d=="string"?JSON.stringify(d):typeof d} (accepted: ${Object.keys(c).map(l=>`'${l}'`).join(" / ")})`);if(s.length!==0)return`SessionOptions: execution knobs outside the accepted set: ${s.length} (no silent fallback to the default):
${s.join(`
`)}
Check the spelling (linearCompute 'i8a8' was renamed to 'a8' in 0.5.0)`},My=e=>{if(e===void 0)return;if(typeof e!="object"||e===null)return`options.expertCache must be an object { slots, hostBytes? } (got ${e===null?"null":typeof e})`;let t=e.slots;if(Array.isArray(t))for(let r=0;r<t.length;r+=1){let o=t[r];if(typeof o!="number"||!Number.isSafeInteger(o)||o<1)return`options.expertCache.slots[${r}] ${_e(o)} must be a positive safe integer (one entry per routed layer)`}else if(typeof t!="number"||!Number.isSafeInteger(t)||t<1)return`options.expertCache.slots ${_e(t)} must be a positive safe integer (or an array of one per routed layer)`;let n=e.hostBytes;if(n!==void 0&&(!Number.isSafeInteger(n)||n<1))return`options.expertCache.hostBytes ${_e(n)} must be a positive safe integer (bytes of experts held in RAM)`},hn=e=>{let t=e[Ln]??l3,n=d3(e.numerics),r=e.linearCompute??"f32",o=n.linear==="reorder"&&r==="f32",a=n.rms_norm==="reorder"&&t.rmsNorm==="subgroup32"?"subgroup32":"workgroup",s=n.attention!=="reorder"?"sequential":t.stateAttention==="parallel"?"parallel":"parallel-fused",i=o?t.linearGemv==="subgroup32"&&e.packedStaticQuantize!==!0?"parallel-subgroup32":"parallel":"sequential";return{rmsNormReduce:a,linearGemvPlanes:o&&t.linearGemvPlanes===!0,linearCompute:r,convCompute:e.convCompute??"f32",attentionCompute:e.attentionCompute??"f32",attentionScoreStorage:e.attentionScoreStorage??"f32",stateAttentionReduce:s,linearGemvReduce:i,fullStateStorage:e.fullStateStorage??"f32",planBackingBudgetBytes:e.planBackingBudgetBytes??gc}},Zo=e=>{let t=i3(e.numerics);if(t!==void 0)return t;let n=u3(e[Ln],"options[REORDER_STRATEGIES]");if(n!==void 0)return n;if(e.packedStaticQuantize!==void 0&&typeof e.packedStaticQuantize!="boolean")return"options.packedStaticQuantize must be a boolean";if(e.integerGemv!==void 0&&typeof e.integerGemv!="boolean")return"options.integerGemv must be a boolean";let r=My(e.expertCache);if(r!==void 0)return r;let{linearCompute:o,convCompute:a,attentionCompute:s,attentionScoreStorage:i,linearGemvReduce:d,fullStateStorage:c,planBackingBudgetBytes:l}=hn(e),u=ZN(o,a,s,i,c);if(u!==void 0)return u;if(e.packedStaticQuantize===!0&&(d!=="parallel"||o!=="f32"))return'packedStaticQuantize needs linear at the level "reorder" (numerics) with linearCompute "f32": it is a form of the parallel GEMV';if(e.integerGemv===!0&&e.packedStaticQuantize!==!0)return'integerGemv requires packedStaticQuantize: true (with linear at the level "reorder" and linearCompute "f32")';if(!Number.isSafeInteger(l)||l<0)return`options.planBackingBudgetBytes ${_e(l)} must be a non-negative safe integer`;let p=e.linearGemvRowsThreadTarget;if(p!==void 0&&(!Number.isSafeInteger(p)||p<1))return`options.linearGemvRowsThreadTarget ${_e(p)} must be a safe integer of at least 1`;let f=e.attentionRowBlockMaxBytes;if(f!==void 0&&(!Number.isSafeInteger(f)||f<1))return`options.attentionRowBlockMaxBytes ${_e(f)} must be a positive safe integer`;if(i==="f16"&&s==="f16")return"attentionScoreStorage 'f16' and attentionCompute 'f16' cannot be given together (attentionCompute 'f16' is a different storage form that holds S as array<f16> \u2014 to halve S without shader-f16, set attentionCompute to 'f32' or 'a8')";if(i==="none"&&s!=="a8")return"attentionScoreStorage 'none' (the online kernel) is implemented only with attentionCompute 'a8'"};var JN=(e,t)=>{if(e===void 0||e==="all")return e;let n=e;if(!Array.isArray(n)||!n.every(o=>typeof o=="string"))throw new w(`options[DISABLED_FUSION_RULES] must be "all" or an array of rule names (got ${_e(n)})`);let r=new Set(n);return uy(t,r),r},Js=(e,t)=>{let n=hn(e);return{packedStaticQuantize:e.packedStaticQuantize??!1,integerGemv:e.integerGemv??!1,linearGemvPlanes:n.linearGemvPlanes,linearGemvReduce:n.linearGemvReduce,linearCompute:n.linearCompute,attentionCompute:n.attentionCompute,attentionScoreStorage:n.attentionScoreStorage,rmsNormReduce:n.rmsNormReduce,rowBlockSplit:e[Qs],disabledFusionRules:JN(e[Xs],t),attentionRowBlockMaxBytes:e.attentionRowBlockMaxBytes}},xc=e=>new Map([...e].flatMap(([t,n])=>{switch(n.seat){case"i4":case"i4f16":return[[t,{storage:n.seat,groupSize:n.groupSize}]];case"f16":case"bf16":case"i8":case"i2":return[[t,{storage:n.seat}]];default:return[]}})),ei=(e,t)=>new Set([...[...e].flatMap(([n,r])=>r.seat==="shared"?[n]:[]),...t?.flatMap(n=>n.weights.map(r=>r.name))??[]]),eG=e=>new Map([...e].flatMap(([t,n])=>n.storage==="i4f16"?[]:[[t,n.storage==="i4"?{storage:n.storage,groupSize:n.groupSize}:{storage:n.storage}]])),ti=e=>{let{knobs:t}=e,n=t.linearGemvReduce==="parallel"||t.packedStaticQuantize||t.linearCompute==="a8"?eG(e.residentWeights):void 0;return{rules:e.rules,...t.disabledFusionRules===void 0?{}:{disabledRules:t.disabledFusionRules},useCounts:e.useCounts,packedStaticQuantize:t.packedStaticQuantize,integerGemv:t.integerGemv,linearGemvPlanes:t.linearGemvPlanes,linearGemvReduce:t.linearGemvReduce,linearCompute:t.linearCompute,attentionCompute:t.attentionCompute,attentionScoreStorage:t.attentionScoreStorage,...e.attentionDevice===void 0?{}:{attentionDevice:e.attentionDevice},linearGemv:e.linearGemv,...n===void 0?{}:{weightLayouts:n},weightsNotF32:new Set([...e.residentWeights.keys(),...e.sharedOrPooledWeights]),rmsNormReduce:t.rmsNormReduce,outputNames:e.outputNames,limits:e.limits,...t.rowBlockSplit===void 0?{}:{rowBlockSplit:t.rowBlockSplit},...t.attentionRowBlockMaxBytes===void 0?{}:{attentionRowBlockMaxBytes:t.attentionRowBlockMaxBytes}}};var b3=e=>`${e}: int4-sym-g-f16 (f16 steps) is read by expert_linear only`,tG=new Set(["f32","i4","i4f16"]),no=e=>{let t=b0(e),n=k0(e),r=w0(e),o=v0(e),a=$0(e),s=y0(e),i=new Map;for(let[d,c]of Object.entries(e.initializers)){let l=`initializer '${d}'`,u=e.values[d].shape.map(Number),p=L(u);if(c.shared!==void 0){let A=s.get(d);i.set(d,{seat:"shared",eligible:t.has(d),i4Eligible:n.has(d),i2Eligible:r.has(d),...A===0||A===1?{consumerAxis:A}:{}});continue}let{codec:f,groupSize:m,rowAxis:g}=c.storage,y=Wn(f),h=a.has(d);if(h&&!tG.has(y))throw new w(`${l}: expert_linear reads f32 / int4-sym-g / int4-sym-g-f16 weights only, not '${f}'`);if(y==="i4f16"&&!o.has(d))throw new w(b3(l));let b;try{b=Dl(f,p,l)}catch(A){throw new w(A instanceof Error?A.message:String(A))}if(y==="f32"||y==="i32"){i.set(d,{seat:"raw",payloadBytes:b});continue}if(!(y==="i4"?t.has(d)&&n.has(d):y==="i2"?t.has(d)&&r.has(d):t.has(d))){if(h||y==="i4f16")throw new w(`${l}: an expert_linear weight is never expanded to f32 on the host, and this ${f} weight cannot stay resident (it is also consumed outside a weight slot, by an op without an i4 decode path, or is a graph output)`);i.set(d,{seat:"expanded",payloadBytes:b,expandedBytes:p*4});continue}if(y==="f16"||y==="bf16"){i.set(d,{seat:y,payloadBytes:b});continue}let x=g??0;if(m===void 0)throw new w(`${l}: quantized codec '${f}' but no groupSize`);let v=s.get(d);if(v!==void 0&&v!==x)throw new w(`${l}: the declared rowAxis ${x} differs from the consuming op's channel axis ${v}`);if(u[x]===void 0)throw new w(`${l}: weight [${u.join(",")}] has no row axis ${x}`);let _=Ii(f,L(po(u,x,m)),l);if(y==="i8"||y==="i2"){i.set(d,{seat:y,payloadBytes:b,scaleBytes:_,rowAxis:x});continue}if(y!=="i4"&&y!=="i4f16"){let A=y;throw new w(`${l}: unhandled codec layout ${JSON.stringify(A)}`)}if(x!==0)throw new w(`${l}: group quantization (${f}) supports rowAxis 0 only (declared ${x})`);i.set(d,{seat:y,payloadBytes:b,scaleBytes:_,groupSize:m})}return i},nG=(e,t)=>{let n=Wn(e);if(n==="f32"||n==="i32")return"raw";if(n==="i4f16")throw new w(b3(`lender codec '${e}'`));return(n==="i4"?t.eligible&&t.i4Eligible:n==="i2"?t.eligible&&t.i2Eligible:t.eligible)?n:"expanded"},_c=class{[B];constructor(t){this[B]=t}},w3=(e,t,n,r)=>{let o=Object.entries(e.initializers).filter(([,d])=>d.shared!==void 0).map(([d])=>d),a=Object.keys(r??{}),s=o.filter(d=>!Object.hasOwn(r??{},d)),i=a.filter(d=>!o.includes(d));if(s.length>0||i.length>0)throw new w(`options.sharedWeights does not match the graph's shared declarations: missing [${s.join(", ")}] / extra [${i.join(", ")}] (exactly one per shared declaration, none missing or extra, MUST)`);return o.map(d=>{let c=(r??{})[d];if(!(c instanceof _c))throw new w(`sharedWeights['${d}']: not a SharedWeight (${typeof c}) \u2014 pass what the lending Session's exportWeight returned`);let l=c[B],u=`sharedWeights['${d}' (lender initializer '${l.initializer}')`;if(l.gpu!==n)throw new w(`${u}: lender and borrower GpuContexts (devices) differ`);let p=e.values[d].shape.map(Number);if(p.length!==l.shape.length||p.some((h,b)=>h!==l.shape[b]))throw new w(`${u}: the declared shape [${p.join(",")}] differs from the lender's [${l.shape.join(",")}]`);let f=e.values[d].dtype;if(f!==l.dtype)throw new w(`${u}: the semantic dtype '${f}' differs from the lender's '${l.dtype}' (the resident form is the same, so the residency class check cannot tell them apart and the same bytes would be read as another type)`);let m=t.get(d);if(m===void 0||m.seat!=="shared")throw new w(`${u}: the residency class is not shared (broken bookkeeping)`);let g=nG(l.codec,m),y=g==="i8"||g==="i2"?m.consumerAxis??0:void 0;if(g!==l.seat||y!==l.rowAxis)throw new w(`${u}: the consuming residency class is not compatible with the lender's (borrower class '${g}'${y===void 0?"":`, row axis ${y}`}, lender class '${l.seat}'${l.rowAxis===void 0?"":`, row axis ${l.rowAxis}`}) \u2014 the same buffer would be read two ways`);return{name:d,shared:c}})},Ly=e=>{let t=[],n=(r,o,a,s)=>{t.push({name:r,seat:o,kind:a,byteLength:an(s),declaredBytes:s})};for(let[r,o]of e)o.seat!=="shared"&&(n(r,o.seat,"payload",o.seat==="expanded"?o.expandedBytes:o.payloadBytes),(o.seat==="i8"||o.seat==="i4"||o.seat==="i4f16"||o.seat==="i2")&&n(r,o.seat,"scale",o.scaleBytes));return t},rG=e=>e.kind==="scale"?"scale":e.seat==="expanded"?"payload (decoded to f32)":"payload",k3=(e,t)=>{let n=[["maxStorageBufferBindingSize",t.maxStorageBufferBindingSize],["maxBufferSize",t.maxBufferSize]],r=[];for(let o of Ly(e)){let a=n.filter(([,s])=>o.byteLength>s).map(([s,i])=>`exceeds ${s} ${i} bytes by ${o.byteLength-i} bytes`);a.length!==0&&r.push(`  - initializer '${o.name}' ${rG(o)} (residency class ${o.seat}, allocated ${o.byteLength} bytes): ${a.join(", ")}`)}if(r.length!==0)throw new w(`${r.length} weight buffers exceed the device limits (detected before allocation):
${r.join(`
`)}
The limits are per buffer, so splitting into blocks (pieces) does not resolve it \u2014 re-export with a smaller storage dtype, or split the weight and rebuild the graph`)};var oG=32,aG=128*2**20,sG=(e,t)=>Math.max(1,Math.min(oG,Math.floor(aG/e),t)),$3=(e,t)=>{if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(t)||t<1)throw new w(`expert load: ${e} experts through ${t} ring slots (broken bookkeeping)`);return Array.from({length:Math.ceil(e/t)},(n,r)=>({first:r*t,count:Math.min(t,e-r*t)}))},iG=(e,t,n,r)=>{let o=`options.expertCache: expert weight '${e}'`,[a,s,i]=n,d=(c,l)=>{if(!Number.isSafeInteger(c)||!Number.isSafeInteger(l)||c%4!==0||l%4!==0)throw new w(`${o}: one expert is ${c} bytes of codes and ${l} bytes of steps \u2014 a slot needs whole u32 words`)};if(t?.seat==="raw"){let c=t.payloadBytes/a;return d(c,0),{plan:{name:e,storage:"f32",codesBytes:c,stepsBytes:0},pool:{seat:"raw",payloadBytes:r*c}}}if(t?.seat==="i4"||t?.seat==="i4f16"){let c=t.payloadBytes/a,l=s*i/t.groupSize*Ti(t.seat==="i4"?"int4-sym-g":"int4-sym-g-f16");return d(c,l),{plan:{name:e,storage:t.seat,groupSize:t.groupSize,codesBytes:c,stepsBytes:l},pool:{...t,payloadBytes:r*c,scaleBytes:r*l}}}throw new w(`${o}: planned as '${t?.seat}' (f32 / i4 / i4f16 only)`)},Up=(e,t,n)=>{let r=My(n);if(r!==void 0)throw new w(r);let o="options.expertCache",{slots:a,hostBytes:s}=n,i=it.get(Le);if(i===void 0)throw new w(`${Le} has no weight slot (broken op table)`);let d=new Map,c=new Map;for(let v of e.nodes){if(v.op!==Le)continue;let S=v.ins[1],_=v.ins[i],A=Object.hasOwn(e.initializers,_)?e.initializers[_]:void 0;if(A===void 0||A.shared===!0)throw new w(`${o}: expert_linear weight '${_}' is ${A===void 0?"not an initializer":"borrowed (shared)"} \u2014 the cache pools the Session's own initializers only`);let P=c.get(_);if(P!==void 0&&P!==S)throw new w(`${o}: weight '${_}' is read under two routings ('${P}' and '${S}') \u2014 one pool follows one slot table`);c.set(_,S);let C=d.get(S)??[];C.includes(_)||C.push(_),d.set(S,C)}if(d.size===0)throw new w(`${o} needs a graph with expert_linear (this graph has none)`);e.nodes.forEach((v,S)=>{v.ins.forEach((_,A)=>{if(c.has(_)&&(v.op!==Le||A!==i))throw new w(`${o}: expert weight '${_}' is also input ${A} of nodes[${S}] (${v.op}) \u2014 a pool is read at expert_linear's weight slot only`)})});for(let v of e.outputs)if(c.has(v))throw new w(`${o}: expert weight '${v}' is a graph output`);let l=typeof a=="number"?new Array(d.size).fill(a):a;if(l.length!==d.size)throw new w(`${o}.slots has ${l.length} entries for ${d.size} routed layers (one per routed layer, in the graph order of their topk nodes)`);let u=[],p=new Map(t),f,m;for(let[v,S]of e.nodes.entries()){let _=S.outs[1],A=S.op===Io&&_!==void 0?d.get(_):void 0;if(_===void 0||A===void 0)continue;let P=Kr(S.attrs,`nodes[${v}] (topk)`);if(m!==void 0&&P!==m)throw new w(`${o}: the routed topk nodes pick ${m} and ${P} experts \u2014 every layer needs the same k`);m=P;let C=l[u.length],G=0,M=A.map(O=>{let I=e.values[O].shape.map(Number),U=I[0];if(f!==void 0&&U!==f)throw new w(`${o}: expert weights hold ${f} and ${U} experts \u2014 every layer needs the same E`);f=U;let{plan:ee,pool:he}=iG(O,t.get(O),I,C);p.set(O,he);let ye={...ee,entryCodesAt:G,entryStepsAt:G+ee.codesBytes};return G+=ee.codesBytes+ee.stepsBytes,ye});u.push({index:_,slots:C,weights:M,entryBytes:G})}if(f===void 0||m===void 0||u.length!==d.size)throw new w(`${o}: an expert_linear index is not the index output of a topk`);for(let[v,S]of u.entries())if(S.slots<m||S.slots>f)throw new w(`${o}.slots${typeof a=="number"?"":`[${v}]`} ${S.slots} must be from the topk k ${m} to the experts E ${f}`);let g=u.map(v=>v.entryBytes),y=Math.min(...g);if(s!==void 0&&s<y)throw new w(`${o}.hostBytes ${s} holds no expert (one expert of a routed layer is ${y} bytes)`);let h=Math.max(...g),b=e.outputs,k=u.map(v=>v.index).filter(v=>!b.includes(v)),x=u.reduce((v,S)=>v+S.slots,0);return{experts:f,picks:m,hostBytes:s,layers:u,ring:{slots:sG(h,x),slotBytes:h},graph:{...e,outputs:[...b,...k]},declaredOutputs:b,residency:p,tableBytes:f*4}},dG=(e,t,n)=>{let r=`options.expertCache: weight '${e.name}'`,o=(i,d,c)=>{let l=new Map;for(let u of i){let[p,f]=u.rows;if(u.payloadBytes!==(f-p)*d)throw new w(`${r}: ${c} block '${u.id}' carries ${u.payloadBytes} bytes for rows [${p}, ${f}), not ${d} per expert`);for(let m=p;m<f;m+=1)l.set(m,{block:u.id,offset:(m-p)*d,length:d})}return Array.from({length:n},(u,p)=>{let f=l.get(p);if(f===void 0)throw new w(`${r}: no ${c} block covers expert ${p}`);return f})},a=o(t.blocks,e.codesBytes,"codes");if(e.storage==="f32")return{codes:a,steps:void 0};let s=t.scale;if(s===void 0)throw new w(`${r}: ${e.storage} but no scale`);return{codes:a,steps:o(s.pieces??[s],e.stepsBytes,"steps")}},v3=(e,t)=>{let n=t?.ranges;if(t===void 0||n===void 0)throw new w("options.expertCache: the container cannot read byte ranges of its blocks (BoundContainer.ranges) \u2014 a miss could not load one expert");return{ranges:e.layers.map(o=>o.weights.map(a=>{let s=t.supplies.get(a.name);if(s===void 0)throw new w(`options.expertCache: weight '${a.name}' has no supply`);let i=dG(a,s,e.experts);for(let d of[...i.codes,...i.steps??[]])if(n.cost(d.block)==="scan")throw new w(`options.expertCache: a range read of block '${d.block}' (weight '${a.name}') re-reads the whole block \u2014 each miss would read it again for one expert`);return i})),reader:n}},S3=(e,t,n,r)=>{if(r.length>e)throw new w(`expert load: one layer needs ${r.length} distinct experts, more than its ${e} slots (load the routing of fewer rows)`);let o=new Set;for(let l=0;l<t.length;l+=1)t[l]>=0&&o.add(t[l]);let a=Array.from({length:e},(l,u)=>u).filter(l=>!o.has(l)),s=new Set(r),i=[...n].filter(l=>!s.has(l)),d=[],c=[];for(let l of r){if(t[l]>=0)continue;let u=a.shift();if(u!==void 0){d.push({expert:l,slot:u});continue}let p=i.shift(),f=p===void 0?-1:t[p];if(p===void 0||f<0)throw new w("expert load: no slot left for a missing expert (the recency list and the table disagree \u2014 broken bookkeeping)");c.push({expert:p,slot:f}),d.push({expert:l,slot:f})}return{load:d,evict:c}},x3=e=>e.flatMap((t,n)=>{let r=new Map(t.evict.map(({expert:o,slot:a})=>[a,o]));if(r.size!==t.evict.length)throw new w("expert load: two evictions of one slot (broken bookkeeping)");return t.load.map(({expert:o,slot:a})=>({layer:n,expert:o,slot:a,victim:r.get(a)}))}),Dy=(e,t,n)=>{let{picks:r}=e,o=t*e.rows*r;return[...new Set(e.ids.subarray(o,o+n*r))]},_3=(e,t)=>{let{rows:n,picks:r,ids:o}=e,a=n;return t.forEach((s,i)=>{let d=i*n*r;for(let c=d;c<d+a*r;c+=1)if(s[o[c]]<0){a=Math.floor((c-d)/r);break}}),a},jp=(e,t,n)=>{let{layers:r,rows:o,picks:a,ids:s}=e;if(r!==t.layers||a!==t.picks||!Number.isSafeInteger(o)||o<0||!(s instanceof Int32Array)||s.length!==r*o*a)throw new w(`${n}: the routing is not [${t.layers}, rows, ${t.picks}] i32 ids of this cache`);for(let i of s)if(i<0||i>=t.experts)throw new w(`${n}: routing id ${i} is not an expert in [0, ${t.experts})`)};var E3=Object.freeze(["Fusion the options passed do not describe: the estimate plans fusion as a Session built with the same options does (the fusion knobs, the fusionRules given, the weights' storage from the residency plan) and counts every fused step it plans, built-in or external, after fusion with the temporaries its rule declares, and the producers and permutes a node step absorbs as absent; a knob omitted is planned at the runtime default, so a window a Session folds under a knob the estimate was not given is counted in its unfused form","Quantized intermediates of linear i8a8 whose weight is borrowed (SessionOptions.sharedWeights \u2014 its storage is the lender's and unknown to the estimate, so the linear is counted as a plain one; with any other weight they are counted when linearCompute 'a8' is passed; every other fusion decision of the estimate reads a borrowed weight as f32 too, so a linear \u2192 static_quantize fold or a packed int8 pairing execution makes on the lender's storage is counted unfused), and the in-node temporaries of conv3d i8a8 (convCompute 'a8' \u2014 the estimate takes no convCompute). The in-node temporaries of attention are counted \u2014 the score S of states-form attention and the row statistics stateAttentionReduce needs, and the score S, row statistics and i8a8 quantized intermediates of the fused attention op with the head-major copies it makes for absorbed permutes (counted with the runtime default f32 unless attentionCompute / attentionScoreStorage is passed; without maxStorageBufferBindingSize only the shapes whose block count is the same on every device are counted [shapes that fit in one block under the WebGPU core default, and shapes whose attentionRowBlockMaxBytes is at most the core default], and no number is returned for the others) \u2014 and so are those of group_norm and of the two-phase argmax / topk","params buffers (kernel constants \u2014 resident for the Session's lifetime, content-addressed cache)","The implementation staging of queue.writeBuffer (not released until the submit completes)","The retirement window (slot backings retired by a budget overrun / the plan LRU eviction are not destroyed before the next plan's allocation and live until the cleanup after flush, so that run holds the retired backings and the new ones at the same time)"]),O3=Object.freeze([...E3,"The expert cache's staging ring (MAP_WRITE | COPY_SRC upload buffers of up to 32 experts \u2014 host-visible upload memory like the writeBuffer staging it replaces)"]),cG=Object.freeze([...O3,"The expert cache's host tier (expertCache.hostBytes of experts in RAM \u2014 host memory, not GPU memory)"]),Kp=(e,t)=>{let n=e.get(t);if(n===void 0)throw new w(`Shape of value '${t}' is unresolved`);return n},B3=2,lG=e=>{let t=new Map;for(let r of e.inputs)t.set(r.name,r.shape);for(let[r,o]of Object.entries(e.values))t.set(r,o.shape);let n=new Set;for(let r of e.nodes)if(Object.keys(r.states).length!==0)for(let o of r.ins){let a=t.get(o)?.[B3];typeof a=="string"&&n.add(a)}return[...n]},uG=e=>{let t=new Set;for(let n of e)Object.keys(n.node.states).length!==0&&t.add(n.inputShapes[0][B3]);return t},A3=(e,t,n)=>{let r=Ip(e,t),o=Xd(e);for(let a of Object.keys(r)){if(o.has(a))throw new w(`Binding '${a}' is a states-only symbol \u2014 give it in options.generation.bindings`);if(n.has(a))throw new w(`Binding '${a}' is the physical chunk-row symbol M \u2014 its values are derived from options.generation.chunkLength (prefill shape) and 1 (decode shape) (the two execution shapes)`)}for(let a of e.symbols)if(!(o.has(a)||n.has(a)||Object.hasOwn(r,a)))throw new w(`Symbol '${a}' is not bound (its value must be given in options.bindings)`);return r},zp=(e,t,n,r)=>{let o=Object.assign(Object.create(null),e);for(let a of t){let s=Sn(a),i=Ul(s,n);if(i===void 0)throw new w(`Scenario '${r}': physical chunk row count ${n} does not have the declared form '${a}' (needs a row count divisible by ${s.coeff} and at least ${s.offset})`);if(Object.hasOwn(o,s.sym)&&o[s.sym]!==i)throw new w(`Scenario '${r}': conflicting bindings for symbol '${s.sym}' (${o[s.sym]} and ${i}) \u2014 the chunk-row declarations disagree within one graph`);o[s.sym]=i}return o},qp=(e,t)=>{if(t!==void 0&&(!Number.isSafeInteger(t)||t<1))throw new w(`options.${e} ${t} must be a positive safe integer`)},pG=(e,t,n,r)=>{if(t===void 0)return{bytes:0,shapes:void 0,bindings:void 0};let o=Object.keys(e.states);if(o.length===0)throw new w("This graph has no states declarations (no GenerationContext can be created, so do not pass options.generation)");gy(t.chunkLength),Tp(t.chunkBuckets,t.chunkLength);let a=Ip(e,t.bindings),s=new Map,i=za(e),d=0;for(let c of o){let l=Bp(c,e.states[c].shape,a);if(s.set(c,l),e.states[c].external)continue;let u=my(c,l,i.has(c),r);yy(c,l,u,n),d+=u}return{bytes:d+ja,shapes:s,bindings:a}},fG=e=>{let t=0,n=0,r=0;for(let o of Ly(e))switch(o.seat){case"raw":n+=o.byteLength;break;case"expanded":r+=o.declaredBytes;break;case"f16":case"bf16":case"i8":case"i4":case"i4f16":case"i2":t+=o.byteLength;break;default:{let a=o.seat;throw new w(`Unhandled residency class: ${JSON.stringify(a)}`)}}return{compressed:t,uncompressed:n,expanded:r}},R3=e=>e.contract.kind==="attention"&&Object.keys(e.node.states).length>0,P3=e=>{if(e.node.op!=="argmax"&&!(e.node.op==="topk"&&Kr(e.node.attrs,"topk estimate")===1))return 0;let t=e.inputShapes[0],n=t[t.length-1],r=e.node.op==="topk"?Gp(n):qa(n);return r===0?0:Mp(L(t.slice(0,-1)),r)},mG=(e,t,n,r,o,a)=>{let s=e.inputShapes[0],i=`attention (states) [${s.join(",")}]`;if(n===void 0)throw new w(`${i}: the temporaries of states-form attention need options.maxStorageBufferBindingSize (the row-block count is decided by the device's granted limit alone)`);let[d,c,l]=s,u=e.node.states.k,p=u===void 0?void 0:t?.get(u);if(p===void 0)throw new w(`${i}: the resolved capacity of state slot 'k' cannot be looked up (an estimate without a GenerationContext cannot count states-form attention)`);let f=Wt(e.node.attrs,i)??0;return yc({batchHeads:d*c,chunkRows:l,capacity:p[2],window:f,fuseStatsPv:e.node.ins.length===3&&Dp(o,Rn(a,On(f)))},tr(n,r)).blocks},gG=(e,t,n,r)=>{let o=Ho(e.rule),a=l=>{let u=r.get(l.key);if(!o){if(u!==void 0)return u.roles;let m=Kl(l.wgsl());return r.set(l.key,{roles:m,wgsl:void 0}),m}let p=l.wgsl();if(u!==void 0){if(u.wgsl!==p)throw cg(l.key);return u.roles}let f=Kl(p);return r.set(l.key,{roles:f,wgsl:p}),f},s={kind:"value",name:e.outputName},i;try{let l=Pp(e),u=[],p=e.dispatches.map((f,m)=>{let g=a(f),{operands:y}=l.dispatches[m];o&&(Ep(e,m,y,g),u.push(g));let h=y.map(b=>{switch(b.kind){case"output":return s;case"temp":return{kind:"temp",id:b.temp};case"weightScale":return;case"bind":return Object.hasOwn(t.initializers,b.name)?void 0:{kind:"value",name:b.name};case"unresolved":throw new w(`fusion rule '${e.rule}': ${b.reason}`);default:{let k=b;throw new w(`Unhandled fused operand: ${JSON.stringify(k)}`)}}});return{roles:g,refs:h}});o&&Op(e,l,u),i={layout:l,dispatches:p}}catch(l){throw o?Vs(e.rule,"resolving its step's dispatches",l):l}let d=C3(e,n);for(let[l,{operands:u}]of i.layout.dispatches.entries())for(let[p,f]of u.entries())f.kind==="temp"&&ky(d.map(m=>m.name),l,e.dispatches[l].key,p+1,f.temp,i.layout.temps[f.temp]);let c=i.dispatches.map(({roles:l,refs:u},p)=>{let f=[],m=[];return u.forEach((g,y)=>{if(g===void 0)return;let h=y+1;if(l.writes.has(h))m.push(g);else if(l.reads.has(h))f.push(g);else throw new w(`dispatch '${e.dispatches[p].key}' binding ${h} has no WGSL storage declaration (the read / read-write role cannot be taken from it)`)}),{reads:f,writes:m}});return{outputs:d,temps:i.layout.temps,dispatches:c,releases:mc(e)}},C3=(e,t)=>Rp(e,t,e.kind==="node"?e.plan.node.ins[0]:void 0).map(n=>({name:n.name,kind:n.kind,byteLength:n.kind==="alloc"?n.byteLength:0,source:n.kind==="alias"?n.source:void 0,uses:n.uses,pinned:n.pinned})),T3=e=>({attentionCompute:e.fusion.knobs.attentionCompute,attentionScoreStorage:e.fusion.knobs.attentionScoreStorage}),hG=(e,t,n,r)=>{let o=Ys(n.fusionRules);if(n.fusionRules!==void 0&&n.fusionRules.length>0&&(n.maxStorageBufferBindingSize===void 0||n.maxComputeWorkgroupsPerDimension===void 0))throw new w("options.fusionRules needs options.maxStorageBufferBindingSize and options.maxComputeWorkgroupsPerDimension (an external rule's matcher may read the device limits and decline a window)");return{rules:o,knobs:{...Js(n,o),rowBlockSplit:void 0},attentionDevice:r,linearGemv:_a.linearGemv,residentWeights:xc(e),sharedOrPooledWeights:ei(e,t),maxComputeWorkgroupsPerDimension:n.maxComputeWorkgroupsPerDimension??Number.MAX_SAFE_INTEGER}},yG=(e,t,n,r)=>{if(t!==void 0)return $c(e,tr(t,n));let o=Xo.maxStorageBufferBindingSize;if(n===void 0||n>o){let a=$c(e,Number.MAX_SAFE_INTEGER);if(a.length!==1||Math.max(a[0].scoreBytes,a[0].statsBytes)>o)throw new w(`${r}: the temporaries of fused attention do not fit in one block under the WebGPU core default binding limit (${o}B), so options.maxStorageBufferBindingSize is needed (the row-block count changes with the device's granted limit)`)}return $c(e,tr(o,n))},bG=(e,t,n,r)=>{if(n!==void 0)return;let o=Xo.maxStorageBufferBindingSize;if(r!==void 0&&r<=o)return;let[a,s]=Kp(t,e.binds[0]),i=Kp(t,e.binds[1])[2],d=a*s*i*4;if(!(d<=o))throw new w(`Estimate: row-block attention '${e.outputName}': the score S (${d}B) does not fit in one block under the WebGPU core default binding limit (${o}B), so options.maxStorageBufferBindingSize is needed (the row-block count changes with the device's granted limit)`)},wG=(e,t,n,r,o,a)=>{let[s,i,d]=Iy(e.inputShapes,a),c={batch:s[0]*s[1],rows:s[2],cols:i[2],depth:s[3]},l=`attention [${s.join(",")}] \xD7 [${i.join(",")}] \xD7 [${d.join(",")}]`,u=T3(o),p=Ko(u,c.depth,c.cols,o.attentionDevice),[f,m,g,y]=t,h=vc(l,{heads:s[1],kvHeads:i[1],depth:c.depth,cols:c.cols},{i8a8:u.attentionCompute==="a8",mask:y!==void 0,band:Hn(e.node.attrs,l)!==void 0,route:p});if(h!==void 0)throw new w(h);let b=[],k=[],x=(W,V)=>(b.push({byteLength:W,allocBefore:k.length,releaseAfter:V}),{kind:"temp",id:b.length-1}),v=Cy(c,p.online===void 0?"whole":p.keyWords),S=W=>{let V={qq:x(v.qk.qq,W),qs:x(v.qk.qs,W),kq:x(v.qk.kq,W),ks:x(v.qk.ks,W)};return k.push({reads:[f],writes:[V.qq,V.qs]}),k.push({reads:[m],writes:[V.kq,V.ks]}),V},_=W=>{let V={vt:x(v.pv.vt,W),vq:x(v.pv.vq,W),vs:x(v.pv.vs,W)};return k.push({reads:[g],writes:[V.vt]}),k.push({reads:[V.vt],writes:[V.vq,V.vs]}),V};if(p.online!==void 0){let W=Oy(c.rows,c),V=4+W.length-1,te=S(V),ve=_(V);return k.push(...W.map(()=>({reads:[te.qq,te.kq,ve.vq,te.qs,te.ks,ve.vs],writes:n}))),{temps:b,dispatches:k}}let A=yG({...c,scoreBytes:By(u.attentionCompute,p)},r,o.attentionRowBlockMaxBytes,l),P=p.qk==="i8a8",C=p.pv==="i8a8",G=Ny(a,p,e.inputShapes,l),M=[G.q,G.k,G.v],O=M.filter(W=>W!==void 0).length+(P?2:0)+(C?2:0)+A.length*3-1,[I,U,ee]=[f,m,g].map((W,V)=>{let te=M[V];if(te===void 0)return W;let ve=x(te,O);return k.push({reads:[W],writes:[ve]}),ve}),he=P?S(O):void 0,ye=C?_(O):void 0;for(let W of A){let V=k.length+2,te=x(W.scoreBytes,V),ve=x(W.statsBytes,V);k.push({reads:he===void 0?y===void 0?[I,U]:[I,U,y]:[he.qq,he.kq,he.qs,he.ks],writes:[te]}),k.push({reads:[te],writes:[ve]}),k.push({reads:ye===void 0?[te,ee,ve]:[te,ye.vq,ve,ye.vs],writes:n})}return{temps:b,dispatches:k}},kG=(e,t)=>{if(e.contract.kind!=="linear")return;let n=it.get(e.node.op),r=n===void 0?void 0:t.fusion.residentWeights.get(e.node.ins[n]),o=r===void 0||r.storage==="i4f16"?"f32":r.storage,a=r?.storage==="i4"?r.groupSize:void 0,s=Us({plan:e,weightStorage:o,groupSize:a,knobs:Zd(t.fusion.knobs),linearGemv:t.fusion.linearGemv,packed:void 0,prologue:void 0});if("refusal"in s)throw new w(s.refusal);if(!R0(s.choice))return;let[i,d]=e.inputShapes;return np(s.choice,{x:i,weight:d,m:L(i.slice(0,-1)),n:d[0],k:d[1],weightStorage:o,groupSize:a,packedScale:void 0,prologue:void 0,geometryProfile:_a,linearI8a8Dot:"emu"})},$G=(e,t,n,r,o)=>{let a=e.dispatches.length-1,s=e.temps.map(d=>(r.push({byteLength:d,allocBefore:0,releaseAfter:a}),{kind:"temp",id:r.length-1})),i=new Set;for(let d of e.dispatches){let c=[],l=[];for(let{operand:u}of d.bindings)u!=="weightScale"&&(u==="out"?l.push(...n):u==="x"?c.push(t[0]):u==="weight"?c.push(t[1]):u==="bias"?c.push(t[2]):i.has(u.temp)?c.push(s[u.temp]):(i.add(u.temp),l.push(s[u.temp])));o.push({reads:c,writes:l})}},vG=(e,t,n,r,o)=>{let{stateAttentionReduce:a,fullStateStorage:s,attentionRowBlockMaxBytes:i}=o,{plan:d,tokenMajor:c,aliasesInput:l}=e;if(c!==void 0&&(d.contract.kind!=="attention"||R3(d)))throw new w(`Estimate: ${d.node.op} carries absorbed permutes (perf-ledger F-3 / F-8), which only a fused attention executes`);let u=d.node.ins.map(y=>({kind:"value",name:y})),p=d.outputs.map(y=>({kind:"value",name:y.name})),f=kG(d,o),m=[],g=[];if(R3(d)){let[y,h,b]=u,[k,x]=d.inputShapes,v=fn(d.node.attrs,`nodes (${d.node.op})`),S=Zs(v?`attention (readonly) [${k.join(",")}]`:`attention (states) [${k.join(",")}] \xD7 [${x.join(",")}]`,v?"readonly":"states",T3(o));if(S!==void 0)throw new w(S);let _=mG(d,n,r,i,a,s);for(let A of _){let P=g.length,C=A.statsBytes===0,G=P+(C?1:2),M={kind:"temp",id:m.length};if(m.push({byteLength:A.scoreBytes,allocBefore:P,releaseAfter:G}),g.push({reads:h===void 0?[y]:[y,h],writes:[M]}),C)g.push({reads:b===void 0?[M]:[M,b],writes:p});else{let O={kind:"temp",id:m.length};m.push({byteLength:A.statsBytes,allocBefore:P,releaseAfter:G}),g.push({reads:[M],writes:[O]}),g.push({reads:b===void 0?[M,O]:[M,O,b],writes:p})}}}else if(d.contract.kind==="attention"){let y=wG(d,u,p,r,o,c);m.push(...y.temps),g.push(...y.dispatches)}else if(d.contract.kind==="groupNorm"){let{groups:y}=Ca(d.node.attrs,`nodes (${d.node.op})`),h=Lu(Mu(d.outputs[0].shape,y)),b={kind:"temp",id:m.length},k={kind:"temp",id:m.length+1};m.push({byteLength:h.partials,allocBefore:0,releaseAfter:3}),m.push({byteLength:h.stats,allocBefore:0,releaseAfter:4});let[x]=u;for(let v=0;v<2;v+=1)g.push({reads:[x,k],writes:[b]}),g.push({reads:[b],writes:[k]});g.push({reads:[x,k,...u.slice(1)],writes:p})}else if(f!==void 0&&f.temps.length>0)$G(f,u,p,m,g);else if(!l&&P3(d)>0){let y={kind:"temp",id:m.length};m.push({byteLength:P3(d),allocBefore:0,releaseAfter:1}),g.push({reads:u,writes:[y]}),g.push({reads:d.node.op==="topk"?[y,...u]:[y],writes:p})}else l||g.push({reads:u,writes:p});return{outputs:C3(e,t),temps:m,dispatches:g,releases:mc(e)}},SG=(e,t,n,r,o,a,s,i)=>{let d={useCounts:Ds(e),outputNames:new Set(e.outputs)},c=o??Xo.maxStorageBufferBindingSize,{maxComputeWorkgroupsPerDimension:l,...u}=s.fusion,{steps:p}=Ap(t,ti({...u,...d,limits:{maxStorageBufferBindingSize:c,maxComputeWorkgroupsPerDimension:l}})),f=p.map(m=>m.kind==="node"?vG(m,d,r,o,s):(m.rule==="rowBlockAttention"&&bG(m,n,o,s.attentionRowBlockMaxBytes),gG(m,e,d,i)));return Np(f,{maxBufferSize:a??Math.max(Xo.maxBufferSize,c),maxStorageBufferBindingSize:c,offsetAlignment:Xo.offsetAlignment}).totalBytes},Fy=(e,t,n)=>{Gu(e,Cd),Zu(e),qp("maxStorageBufferBindingSize",n.maxStorageBufferBindingSize),qp("maxBufferSize",n.maxBufferSize),qp("maxComputeWorkgroupsPerDimension",n.maxComputeWorkgroupsPerDimension);let r=n.planBackingBudgetBytes??gc;if(!Number.isSafeInteger(r)||r<0)throw new w(`options.planBackingBudgetBytes ${_e(r)} must be a non-negative safe integer`);let o=n.attentionRowBlockMaxBytes;if(o!==void 0&&(!Number.isSafeInteger(o)||o<1))throw new w(`options.attentionRowBlockMaxBytes ${_e(o)} must be a positive safe integer`);let a=Zo({[Ln]:n[Ln],numerics:n.numerics,attentionCompute:n.attentionCompute,attentionScoreStorage:n.attentionScoreStorage,linearCompute:n.linearCompute,fullStateStorage:n.fullStateStorage,packedStaticQuantize:n.packedStaticQuantize,integerGemv:n.integerGemv});if(a!==void 0)throw new w(a);let{stateAttentionReduce:s}=hn({[Ln]:n[Ln],numerics:n.numerics}),i=n.attentionDevice;if(i===void 0&&n.attentionScoreStorage==="none")throw new w("attentionScoreStorage 'none' needs options.attentionDevice (the online kernel's route is decided by the device's subgroups and workgroup-storage limit)");if(i!==void 0){if(typeof i.subgroups!="boolean")throw new w(`options.attentionDevice.subgroups must be a boolean (${typeof i.subgroups})`);qp("attentionDevice.maxComputeWorkgroupStorageSize",i.maxComputeWorkgroupStorageSize);let{onlineKeyWords:O}=i;if(O!==void 0&&O!=="tiled")throw new w(`options.attentionDevice.onlineKeyWords must be "tiled" or absent (${JSON.stringify(O)})`)}let d=i??qs,c=lG(e),l=new Set(c.map(O=>Sn(O).sym)),u=A3(e,n.bindings,l),p=n.fullStateStorage??"f32",f=pG(e,n.generation,n,p),m=n.expertCache===void 0?void 0:Up(e,t,n.expertCache),g=m?.graph??e,y=hG(t,m?.layers,n,d),h=fG(m?.residency??t),b=m===void 0?h:{...h,uncompressed:h.uncompressed+m.layers.length*an(m.tableBytes)},k=n.generation?.chunkLength;if(k===void 0&&c.length>0)throw new w(`The physical chunk-row symbols M [${c.join(", ")}] can only be bound by options.generation.chunkLength (a graph with states-form nodes needs a GenerationContext)`);let x=k===void 0?[["run",u]]:[["prefill",zp(u,c,k,"prefill")],["decode",zp(u,c,1,"decode")]],v=n.generation;if(v?.scenarios!==void 0){let O=new Set(["run","prefill","decode"]);for(let I of v.scenarios){if(O.has(I.name))throw new w(`Scenario name '${I.name}' already exists (the reserved names are run / prefill / decode)`);if(O.add(I.name),!Number.isSafeInteger(I.chunkLength)||I.chunkLength<1||I.chunkLength>v.chunkLength)throw new w(`Scenario '${I.name}': physical chunk row count ${I.chunkLength} is not an integer in 1..${v.chunkLength} (generation.chunkLength)`);let U=A3(e,{...n.bindings,...I.bindings},l);x.push([I.name,zp(U,c,I.chunkLength,I.name)])}}let S=(v?.chunkBuckets??[]).map(O=>{let I=`bucket ${O}`;return[I,zp(u,c,O,I)]}),_=v===void 0?void 0:hy(v.chunkLength,v.chunkBuckets??[]),A=new Map,P=([O,I])=>{f.bindings!==void 0&&Ju(f.bindings,I);let U=Fs(e,I,f.shapes);_!==void 0&&$y(uG(U.nodes),_);let ee=0;for(let he of e.inputs)ee+=an(L(Kp(U.shapes,he.name))*4);for(let he of g.outputs)ee+=an(L(Kp(U.shapes,he))*4);return{name:O,ioBytes:ee,workspaceBytes:SG(g,U.nodes,U.shapes,f.shapes,n.maxStorageBufferBindingSize,n.maxBufferSize,{stateAttentionReduce:s,fullStateStorage:p,attentionRowBlockMaxBytes:o,attentionDevice:d,fusion:y},A)}},C=x.map(P),G=b.compressed+b.uncompressed+b.expanded,M=Math.max(...[...C,...S.map(P)].map(O=>O.ioBytes+O.workspaceBytes));return{resident:{weights:{compressedBytes:b.compressed,uncompressedBytes:b.uncompressed,expandedBytes:b.expanded,totalBytes:G},stateBytes:f.bytes},scenarios:C,planBackingBudgetBytes:r,peakAccountedBytes:G+f.bytes+Math.max(r,M),unaccounted:m===void 0?E3:m.hostBytes===void 0?O3:cG}};var I3=e=>`${e.block}@${e.offset}`,N3=async e=>new Uint8Array(await crypto.subtle.digest("SHA-256",e)),G3=(e,t,n,r)=>{let o=[];for(let a=t.first;a<t.first+t.count;a+=1){let s=e.ranges.codes[a],i=(a-t.first)*e.codesBytes;if(s===void 0||s.offset!==i||i+s.length>n.byteLength)throw new w(`expert cache: the codes of expert ${a} of '${e.name}' do not sit where the item's rows put them (broken bookkeeping)`);o.push({expert:a,range:s,entryAt:e.entryCodesAt,bytes:n.subarray(i,i+s.length)})}return r!==void 0&&e.ranges.steps!==void 0&&e.ranges.steps.forEach((a,s)=>{let i=s*e.stepsBytes;if(i+a.length>r.byteLength)throw new w(`expert cache: the steps of '${e.name}' are shorter than its experts (broken bookkeeping)`);o.push({expert:s,range:a,entryAt:e.entryStepsAt,bytes:r.subarray(i,i+a.length)})}),o},M3=async(e,t,n,r,o)=>{await Promise.all(G3(t,n,r,o).map(async({range:a,bytes:s})=>{e.set(I3(a),await N3(s))}))},L3=(e,t,n,r,o)=>{for(let{expert:a,entryAt:s,bytes:i}of G3(t,n,r,o))e.fill(t.layer,a,s,i)},xG=()=>({loaded:0,evicted:0,fromHost:0,fromContainer:0,bytes:0,uploadedBytes:0,readMs:0,uploadMs:0}),Vp=class{slots;experts;layers;picks;#e;#t;#n;#r;#a;#s={runs:0,missedRuns:0,loads:0,loadedExperts:0,evictedExperts:0,hostExperts:0,containerExperts:0,bytesRead:0,bytesUploaded:0,loadMs:0,readMs:0,uploadMs:0};#i;constructor(t,n){this.#e=t,this.#t=n,this.#n=t.host,this.slots=Object.freeze(t.layers.map(r=>r.slots)),this.experts=t.experts,this.layers=t.layers.length,this.picks=t.picks,this.#r=t.layers.map(()=>new Int32Array(t.experts).fill(-1)),this.#a=t.layers.map(()=>new Map)}run(t,n={},r){let o;try{if(this.#o("run"),o=r===void 0?void 0:{context:r.context,queryLength:r.queryLength,commit:r.commit,chain:r.chain,bidirectionalRows:r.bidirectionalRows},o!==void 0&&o.commit!=="deferred")throw new w("expertCache.run: a generation run needs commit 'deferred' (a run that missed is run again after commit(0))")}catch(a){return Promise.reject(a)}return this.#t.run(t,n,o,{admit:()=>this.#o("run"),settle:a=>this.#d(a,o)})}load(t){let n;try{this.#o("load");let r=t.ids;n={layers:t.layers,rows:t.rows,picks:t.picks,ids:r instanceof Int32Array?r.slice():r},jp(n,this,"expertCache.load")}catch(r){return Promise.reject(r)}return this.#t.serialize(()=>this.#c(n))}touch(t,n){this.#o("touch");let r={layers:t.layers,rows:t.rows,picks:t.picks,ids:t.ids};if(jp(r,this,"expertCache.touch"),!Number.isSafeInteger(n)||n<0||n>r.rows)throw new w(`expertCache.touch: rows ${n} is not in [0, ${r.rows}]`);let o=a=>r.ids.subarray(a*r.rows*this.picks,(a*r.rows+n)*this.picks);this.#r.forEach((a,s)=>{for(let i of o(s))if(a[i]<0)throw new w(`expertCache.touch: expert ${i} of layer ${s} is not resident (touch the routing of a run with no miss, before the next load)`)}),this.#a.forEach((a,s)=>{for(let i of o(s))a.delete(i),a.set(i,!0)})}stats(){return{...this.#s,hostHeldExperts:this.#n?.heldExperts??0,hostHeldBytes:this.#n?.heldBytes??0}}release(){this.#n?.clear()}#o(t){if(this.#i!==void 0)throw new w(`expertCache.${t}: the cache is unusable \u2014 ${this.#i}`);if(this.#t.disposed())throw new w(`expertCache.${t}: the Session is disposed`)}#d(t,n){let r=this.#e.layers.map(p=>{let f=t[p.index];if(f===void 0||f.dtype!=="i32"||f.shape.length!==2||f.shape[1]!==this.picks)throw new w(`expert cache: the routing '${p.index}' did not come back as [rows, ${this.picks}] i32 (broken bookkeeping)`);return{tokens:f.shape[0],ids:f.data}}),o=r[0].tokens;if(r.some(p=>p.tokens!==o))throw new w("expert cache: the routed layers came back with different row counts");let a=n===void 0?o:n.queryLength;if(a>o)throw new w(`expert cache: ${a} real rows but the routing has ${o} (broken bookkeeping)`);let s=a*this.picks,i=new Int32Array(this.layers*s);r.forEach((p,f)=>i.set(p.ids.subarray(0,s),f*s));let d={layers:this.layers,rows:a,picks:this.picks,ids:i};jp(d,this,"expert cache");let c=0;this.#r.forEach((p,f)=>{for(let m of Dy(d,f,a))p[m]<0&&(c+=1)});let l=_3(d,this.#r);this.#s.runs+=1,c>0&&(this.#s.missedRuns+=1);let u=Object.create(null);for(let p of this.#e.declaredOutputs){let f=t[p];if(f===void 0)throw new w(`expert cache: output '${p}' did not come back`);u[p]=f}return{outputs:u,routing:d,missing:c,firstMissingRow:l}}async#c(t){this.#o("load"),Te(this.#t.gpu,"expert load");let n=x3(this.#r.map((s,i)=>S3(this.#e.layers[i].slots,s,this.#a[i].keys(),Dy(t,i,t.rows)))),r=xG();if(n.length===0)return{...r,ms:0};let o=performance.now(),a=0;try{for(let s of $3(n.length,this.#e.ring.slots)){let i=n.slice(s.first,s.first+s.count),d=await this.#l(i),c=await this.#g(i,d.entries);r.loaded+=i.length,r.evicted+=i.filter(l=>l.victim!==void 0).length,r.fromHost+=i.length-d.read,r.fromContainer+=d.read,r.bytes+=d.bytes,r.uploadedBytes+=d.entries.reduce((l,u)=>l+u.byteLength,0),r.readMs+=d.readMs,r.uploadMs+=c}}finally{if(a=performance.now()-o,r.loaded>0){let s=this.#s;s.loads+=1,s.loadedExperts+=r.loaded,s.evictedExperts+=r.evicted,s.hostExperts+=r.fromHost,s.containerExperts+=r.fromContainer,s.bytesRead+=r.bytes,s.bytesUploaded+=r.uploadedBytes,s.loadMs+=a,s.readMs+=r.readMs,s.uploadMs+=r.uploadMs}}return{...r,ms:a}}async#l(t){let n=this.#n,r=t.map(u=>n?.get(u.layer,u.expert)),o=t.filter((u,p)=>r[p]===void 0);if(o.length===0)return{entries:r.filter(u=>u!==void 0),read:0,bytes:0,readMs:0};let a=performance.now(),s=await Promise.all(o.map(u=>this.#p(u))),i=performance.now()-a,d=0,c=0;return{entries:t.map((u,p)=>{let f=r[p];if(f!==void 0)return f;let m=s[d];return d+=1,c+=m.byteLength,n?.put(u.layer,u.expert,m),m}),read:o.length,bytes:c,readMs:i}}async#p(t){let n=this.#e.layers[t.layer],r=new Uint8Array(n.entryBytes);return await Promise.all(n.weights.flatMap(o=>[this.#u(o.ranges.codes[t.expert]).then(a=>r.set(a,o.entryCodesAt)),...o.ranges.steps===void 0?[]:[this.#u(o.ranges.steps[t.expert]).then(a=>r.set(a,o.entryStepsAt))]])),r}async#g(t,n){let r=performance.now(),o=this.#t.gpu,a=o.device,s=this.#e.ring;await s.acquire(t.length,o).catch(d=>{throw this.#f(d),d}),je(a);try{let d=s.stage(n),c=a.createCommandEncoder();t.forEach((u,p)=>{for(let f of this.#e.layers[u.layer].weights)c.copyBufferToBuffer(d[p],f.entryCodesAt,f.codes,u.slot*f.codesBytes,f.codesBytes),f.steps!==void 0&&c.copyBufferToBuffer(d[p],f.entryStepsAt,f.steps,u.slot*f.stepsBytes,f.stepsBytes)}),a.queue.submit([c.finish()]),s.remap(t.length);let l=new Set;for(let u of t){let p=this.#r[u.layer],f=this.#a[u.layer];u.victim!==void 0&&(p[u.victim]=-1,f.delete(u.victim)),p[u.expert]=u.slot,f.set(u.expert,!0),l.add(u.layer)}this.#r.forEach((u,p)=>{l.has(p)&&a.queue.writeBuffer(this.#e.layers[p].table,0,u)})}catch(d){throw this.#f(d),await qe(a),d}let i=await ze(a,"expert load").catch(d=>{throw this.#f(d),d});if(i!==void 0)throw this.#f(i),i;return performance.now()-r}async#u(t){let n=await this.#e.reader.read(t.block,t.offset,t.length);if(n.byteLength!==t.length)throw new K(`block '${t.block}': read ${n.byteLength} bytes of a ${t.length}-byte expert range`);let r=this.#e.digests;if(r===void 0)return n;let o=r.get(I3(t));if(o===void 0)throw new w(`expert cache: no digest of block '${t.block}' at ${t.offset} was taken at construction (broken bookkeeping)`);if((await N3(n)).some((s,i)=>s!==o[i]))throw new K(`block '${t.block}': bytes [${t.offset}, ${t.offset+t.length}) differ from the bytes verified at construction (SHA-256 mismatch \u2014 the source changed under the Session)`);return n}#f(t){this.#i??=`a load failed in its staging ring or after its GPU writes were issued (${t instanceof Error?`${t.name}: ${t.message}`:String(t)}), so the slot tables can no longer be trusted \u2014 build a new Session`}};var Ka=256,Yp=e=>{let t=id.find(r=>r===e.op);if(t===void 0)throw new $(`reduce codegen: op '${e.op}' is not in the reduce vocabulary`);let n=Na(t);if(!n.dtypes.includes(e.dtype))throw new $(`reduce codegen: op '${t}' cannot run dtype '${e.dtype}'`);return{op:t,from:e.dtype,to:Is(n,0,e.dtype,"reduce codegen")}},Hp={f32:"f32",i32:"i32",bool:"u32"},D3="3.402823466e38",F3={sum:{f32:"0.0",i32:"0i"},amax:{f32:`-${D3}`},amin:{f32:D3}},W3={amax:Tt,amin:m2},U3={sum:(e,t)=>`${e} + ${t}`,amax:(e,t)=>`nan_max(${e}, ${t})`,amin:(e,t)=>`nan_min(${e}, ${t})`},j3=(e,t)=>t==="bool"?`select(0i, 1i, ${e} != 0u)`:e,z3=e=>{let{op:t,from:n,to:r}=Yp(e);return`reduce:v2:${t}:${n}>${r}:wg${Ka}`},q3=e=>{let{op:t,from:n,to:r}=Yp(e),o=U3[t],a=F3[t][r];if(a===void 0)throw new $(`reduce codegen: op '${t}' has no identity for output dtype '${r}'`);let s=Hp[r],i=n===r?n:`${n}>${r}`,d=W3[t],c=d===void 0?[]:[Ie,d];return[`// karume row reduce ${t} (last dim, ${i}, generated)`,"struct Params {","  rows: u32,","  dim: u32,","}","@group(0) @binding(0) var<uniform> params: Params;",`@group(0) @binding(1) var<storage, read> x: array<${Hp[n]}>;`,`@group(0) @binding(2) var<storage, read_write> out: array<${s}>;`,"",...c.flatMap(l=>[l,""]),`var<workgroup> scratch: array<${s}, ${Ka}>;`,"",`@compute @workgroup_size(${Ka})`,"fn main(","  @builtin(workgroup_id) wid: vec3<u32>,","  @builtin(local_invocation_id) lid3: vec3<u32>,","  @builtin(num_workgroups) nwg: vec3<u32>,",") {","  let lid = lid3.x;","  let dim = params.dim;","  var row = wid.x;","  while (row < params.rows) {","    let base = row * dim;",`    var acc = ${a};`,"    var i = lid;","    while (i < dim) {",`      acc = ${o("acc",j3("x[base + i]",n))};`,`      i = i + ${Ka}u;`,"    }","    scratch[lid] = acc;","    workgroupBarrier();",`    var stride = ${Ka/2}u;`,"    while (stride > 0u) {","      if (lid < stride) {",`        scratch[lid] = ${o("scratch[lid]","scratch[lid + stride]")};`,"      }","      workgroupBarrier();","      stride = stride / 2u;","    }","    if (lid == 0u) {","      out[row] = scratch[0u];","    }","    // line up the end of the scratch[0] reads before the next row overwrites scratch[lid]","    workgroupBarrier();","    row = row + nwg.x;","  }","}",""].join(`
`)},K3=(e,t)=>{E("reduce params",{rows:e,dim:t}),Re("reduce params",{dim:t},Ka);let n=new Uint32Array(4);return n[0]=e,n[1]=t,n},ni=Ka,_G=e=>{let t=Math.log2(e);if(!Number.isInteger(t))throw new $(`reduce codegen: workgroup size ${e} is not a power of 2`);return t},Ac=16,Wy=e=>{let t=Math.log2(e);if(!Number.isInteger(t)||t<0||e>ni)throw new $(`reduce codegen: axis split ${e} is not a power of 2 up to ${ni}`);return t},V3=(e=Ac)=>ni>>>Wy(e),H3=(e,t=Ac)=>{let{op:n,from:r,to:o}=Yp(e);return Wy(t),`reduce:v2:${n}:${r}>${o}:axis:s${t}:wg${ni}`},Y3=(e,t=Ac)=>{let{op:n,from:r,to:o}=Yp(e),a=U3[n],s=F3[n][o];if(s===void 0)throw new $(`reduce codegen: op '${n}' has no identity for output dtype '${o}'`);let i=Hp[o],d=r===o?r:`${r}>${o}`,c=W3[n],l=c===void 0?[]:[Ie,c],u=ni,p=_G(u),f=Wy(t),m=u>>>f,g=m,y=p-f+1,h=[];for(let b=1;b<t;b*=2)h.push(`    if (s % ${2*b}u == 0u) {`,`      roots[lid.x] = ${a("roots[lid.x]",`roots[lid.x + ${b*m}u]`)};`,"    }","    workgroupBarrier();");return[`// karume axis reduce ${n} (non-last dim, ${d}, split ${t}, generated)`,"struct Params {","  out_count: u32,","  axis_len: u32,","  inner: u32,","}","@group(0) @binding(0) var<uniform> params: Params;",`@group(0) @binding(1) var<storage, read> x: array<${Hp[r]}>;`,`@group(0) @binding(2) var<storage, read_write> out: array<${i}>;`,"",`var<workgroup> roots: array<${i}, ${u}>;`,"",...l.flatMap(b=>[b,""]),`@compute @workgroup_size(${u})`,"fn main(","  @builtin(workgroup_id) wid: vec3<u32>,","  @builtin(local_invocation_id) lid: vec3<u32>,","  @builtin(num_workgroups) nwg: vec3<u32>,",") {",`  let o = lid.x % ${m}u;`,`  let s = lid.x / ${m}u;`,"  let inner = params.inner;","  let axis_len = params.axis_len;",`  var tb = wid.x * ${m}u;`,"  while (tb < params.out_count) {","    let t = tb + o;",`    var root = ${s};`,"    if (t < params.out_count) {","      // output index t = outer\xB7inner + i; back to the base address with only the reduced axis removed","      let base = (t / inner) * axis_len * inner + (t % inner);",`      var acc: array<${i}, ${y}>;`,`      for (var j = 0u; j < ${g}u; j = j + 1u) {`,"        // the row reduce's leaf order (bit reversal), restricted to this subtree's aligned range",`        let slot = reverseBits(s * ${g}u + j) >> ${32-p}u;`,`        var v = ${s};`,"        var c = slot;","        while (c < axis_len) {",`          v = ${a("v",j3("x[base + c * inner]",r))};`,`          c = c + ${u}u;`,"        }","        var k = 0u;","        while ((j & (1u << k)) != 0u) {",`          v = ${a("acc[k]","v")};`,"          k = k + 1u;","        }","        acc[k] = v;","      }",`      root = acc[${y-1}u];`,"    }","    roots[lid.x] = root;","    workgroupBarrier();",...h,"    if (s == 0u && t < params.out_count) {","      out[t] = roots[o];","    }",`    tb = tb + nwg.x * ${m}u;`,"  }","}",""].join(`
`)},Q3=(e,t,n)=>{E("axis reduce params",{out_count:e,axis_len:t,inner:n}),Re("axis reduce params",{axis_len:t},ni);let r=new Uint32Array(4);return r[0]=e,r[1]=t,r[2]=n,r};var Rc=256,Uy=`cumsum:v1:f32:wg${Rc}`,X3=["// karume cumsum (last dim, f32, sequential per row)","struct Params {","  rows: u32,","  dim: u32,","}","@group(0) @binding(0) var<uniform> params: Params;","@group(0) @binding(1) var<storage, read> x: array<f32>;","@group(0) @binding(2) var<storage, read_write> out: array<f32>;","",`@compute @workgroup_size(${Rc})`,"fn main(","  @builtin(global_invocation_id) gid: vec3<u32>,","  @builtin(num_workgroups) nwg: vec3<u32>,",") {",`  let stride = nwg.x * ${Rc}u;`,"  var row = gid.x;","  while (row < params.rows) {","    let base = row * params.dim;","    var acc = 0.0;","    var j = 0u;","    while (j < params.dim) {","      acc = acc + x[base + j];","      out[base + j] = acc;","      j = j + 1u;","    }","    row = row + stride;","  }","}",""].join(`
`),Z3=(e,t)=>{E("cumsum params",{rows:e,dim:t});let n=new Uint32Array(4);return n[0]=e,n[1]=t,n};var Pc=256,zy=`masked_fill:v1:f32:bool:r${ue}:wg${Pc}`,jy=e=>1+e,J3=e=>1+ue+e,eA=1+2*ue,tA=[`// karume masked_fill (out = select(x, value, mask), rank ${ue}, f32 / mask bool)`,"@group(0) @binding(0) var<storage, read> params: array<u32>;","@group(0) @binding(1) var<storage, read> x: array<f32>;","@group(0) @binding(2) var<storage, read> mask: array<u32>;","@group(0) @binding(3) var<storage, read_write> out: array<f32>;","",`@compute @workgroup_size(${Pc})`,"fn main(","  @builtin(global_invocation_id) gid: vec3<u32>,","  @builtin(num_workgroups) nwg: vec3<u32>,",") {","  let n = params[0u];",`  let fill = bitcast<f32>(params[${eA}u]);`,`  let stride = nwg.x * ${Pc}u;`,"  var i = gid.x;","  while (i < n) {","    var rem = i;",...Array.from({length:ue-1},(e,t)=>{let n=ue-1-t;return`    let c${n} = rem % params[${jy(n)}u]; rem = rem / params[${jy(n)}u];`}),"    let c0 = rem;",`    let mask_index = ${Array.from({length:ue},(e,t)=>`c${t} * params[${J3(t)}u]`).join(" + ")};`,"    // bool is stored as u32 0 / 1 (ADR 0009) \u2014 only the true positions are replaced with the fill value","    out[i] = select(x[i], fill, mask[mask_index] != 0u);","    i = i + stride;","  }","}",""].join(`
`),nA=(e,t,n)=>{if(e.length<1||e.length>ue)throw new $(`masked_fill params: output rank ${e.length} is outside 1..${ue}`);if(t.length!==e.length)throw new $(`masked_fill params: mask stride count ${t.length} differs from output rank ${e.length}`);if(!Number.isFinite(Math.fround(n)))throw new $(`masked_fill params: fill value is not finite as f32 (${n})`);let r=e.reduce((s,i)=>s*i,1);E("masked_fill params",{...Object.fromEntries(e.map((s,i)=>[`out_dims[${i}]`,s])),...Object.fromEntries(t.map((s,i)=>[`mask_strides[${i}]`,s])),n:r});let o=ue-e.length,a=new Uint32Array(2+2*ue);a[0]=r;for(let s=0;s<ue;s+=1)a[jy(s)]=s<o?1:e[s-o],a[J3(s)]=s<o?0:t[s-o];return new Float32Array(a.buffer)[eA]=n,a};var ri=32,AG=4286578688,rA=8,RG=e=>rA*ri*(e+1),PG=e=>Math.floor(e/(rA*ri))-1;var oA=(e,t,n)=>{if(E(`${n} topk`,{k:e}),e<1)throw new $(`${n}: topk k must be a positive integer (${e})`);let r=PG(t);if(e>r)throw new $(`${n}: topk k=${e} exceeds the implementation limit ${r} (workgroup storage needs ${RG(e)} bytes but the device limit is ${t} bytes, ${ri} lanes per row)`)},aA=e=>`topk:v2:f32+i32:lastdim:desc:minindex:k${e}:wg${ri}`,sA=e=>{let t=ri;return`// karume topk (last dim, f32 values + i32 indices, descending, min-index tie-break, -inf identity, k=${e})
struct Params {
  rows: u32,
  dim: u32,
  neg_inf: u32,
}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> x: array<u32>;
@group(0) @binding(2) var<storage, read_write> values: array<u32>;
@group(0) @binding(3) var<storage, read_write> indices: array<i32>;

${us}

var<workgroup> cand_value: array<u32, ${e*t}>;
var<workgroup> cand_index: array<u32, ${e*t}>;
var<workgroup> head_value: array<u32, ${t}>;
var<workgroup> head_index: array<u32, ${t}>;

@compute @workgroup_size(${t})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid3: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let lid = lid3.x;
  let dim = params.dim;
  let neg_inf = f32_rank_key(params.neg_inf);
  let block = lid * ${e}u;
  var row = wid.x;
  while (row < params.rows) {
    let base = row * dim;
    // phase 1: lane-local top-k. The identity is the weakest in both value and index (sentinel
    // dim = no candidate), so a real element always wins \u2014 even an all -inf row gives k entries
    // from the smallest index
    for (var s = 0u; s < ${e}u; s = s + 1u) {
      cand_value[block + s] = neg_inf;
      cand_index[block + s] = dim;
    }
    var i = lid;
    while (i < dim) {
      let v = f32_rank_key(x[base + i]);
      // a candidate that cannot beat the tail (the weakest) is dropped here. Only a winner goes on
      // to the insertion that keeps the descending order
      if (rank_key_beats(v, i, cand_value[block + ${e-1}u], cand_index[block + ${e-1}u])) {
        var s = ${e-1}u;
        while (s > 0u && rank_key_beats(v, i, cand_value[block + s - 1u], cand_index[block + s - 1u])) {
          cand_value[block + s] = cand_value[block + s - 1u];
          cand_index[block + s] = cand_index[block + s - 1u];
          s = s - 1u;
        }
        cand_value[block + s] = v;
        cand_index[block + s] = i;
      }
      i = i + ${t}u;
    }
    // phase 2: merge. The maximum of the lanes' heads = the maximum of the remaining set (each
    // block is descending), so k rounds give values descending, ties by ascending index. The
    // cursor advances at most k-1 times, so block + cursor always stays inside the block
    var cursor = 0u;
    for (var r = 0u; r < ${e}u; r = r + 1u) {
      head_value[lid] = cand_value[block + cursor];
      head_index[lid] = cand_index[block + cursor];
      workgroupBarrier();
      var stride = ${t/2}u;
      while (stride > 0u) {
        if (lid < stride) {
          let other = head_value[lid + stride];
          let other_at = head_index[lid + stride];
          if (rank_key_beats(other, other_at, head_value[lid], head_index[lid])) {
            head_value[lid] = other;
            head_index[lid] = other_at;
          }
        }
        workgroupBarrier();
        stride = stride / 2u;
      }
      let won = head_index[0u];
      if (lid == 0u) {
        values[row * ${e}u + r] = x[base + won];
        indices[row * ${e}u + r] = i32(won);
      }
      // the scan splits work by i \u2261 lid (mod ${t}), so the winning element's owner is won % ${t}
      if (won % ${t}u == lid) {
        cursor = cursor + 1u;
      }
      // make every read of won finish before the next round overwrites head
      workgroupBarrier();
    }
    row = row + nwg.x;
  }
}
`},iA=(e,t)=>{if(E("topk params",{rows:e,dim:t}),Re("topk params",{dim:t},ri),t<1)throw new $(`topk params: dim must be a positive integer (${t})`);let n=new Uint32Array(4);return n[0]=e,n[1]=t,n[2]=AG,n};var Qp=async(e,t,n,r,o,a)=>{let s=t.outputs[0].shape.length===0?[1]:[...t.outputs[0].shape],i=s.length,d=n.op===In?{op:In,rank:i,dtype:n.dtype,to:n.to}:{op:n.op,rank:i,dtype:n.dtype},c=zu(d),{pipeline:l,layout:u,roles:p}=await e.state.cache.get(c,qu(d)),f=e.writeParams(Ku(d,s,t.inputShapes,Od(t.contract,t.node.attrs,`nodes (${t.node.op})`)),nr),m=X(L(s),Ma,e.state.gpu.limits.maxComputeWorkgroupsPerDimension);a.dispatch({key:c,pipeline:l,layout:u,roles:p,params:f,bindings:[...r.map((g,y)=>({binding:y+1,source:g})),{binding:r.length+1,source:o[0]}],workgroups:[m,1,1]})},dA=async(e,t,n,r,o,a)=>{let s=t.inputShapes[0],i=_d(t.node.attrs,`nodes (${t.node.op})`),d={op:n,dtype:t.inputDtypes[0]},c=i===s.length-1,l=L(t.outputs[0].shape),u=Ac,p=c?z3(d):H3(d,u),{pipeline:f,layout:m,roles:g}=await e.state.cache.get(p,c?q3(d):Y3(d,u)),y=L(s.slice(i+1)),h=e.writeParams(c?K3(l,s[i]):Q3(l,s[i],y),q),b=X(l,c?1:V3(u),e.state.gpu.limits.maxComputeWorkgroupsPerDimension);a.dispatch({key:p,pipeline:f,layout:m,roles:g,params:h,bindings:[{binding:1,source:r[0]},{binding:2,source:o[0]}],workgroups:[b,1,1]})},cA=async(e,t,n,r,o)=>{let a=t.inputShapes[0],s=a[a.length-1],i=L(a.slice(0,-1)),d=e.state.gpu.limits.maxComputeWorkgroupsPerDimension,c=qa(s);if(i>0&&c>0){await lA(e,i,s,c,n[0],r[0],o);return}let{pipeline:l,layout:u,roles:p}=await e.state.cache.get(by,a_),f=e.writeParams(s_(i,s),q);o.dispatch({key:by,pipeline:l,layout:u,roles:p,params:f,bindings:[{binding:1,source:n[0]},{binding:2,source:r[0]}],workgroups:[X(i,1,d),1,1]})},lA=async(e,t,n,r,o,a,s,i)=>{let d=e.state.gpu.limits.maxComputeWorkgroupsPerDimension,c=i===void 0?d_:f_,l=await e.state.cache.get(wy,l_),u=await e.state.cache.get(c,i===void 0?p_:m_()),p=e.writeParams(g_(t,n,r),q),f=s.allocTemp(Mp(t,r));s.dispatch({key:wy,pipeline:l.pipeline,layout:l.layout,roles:l.roles,params:p,bindings:[{binding:1,source:o},{binding:2,source:f}],workgroups:[D(r,1,d,"argmax split partial"),X(t,1,d),1]}),s.dispatch({key:c,pipeline:u.pipeline,layout:u.layout,roles:u.roles,params:p,bindings:[{binding:1,source:f},{binding:2,source:a},...i===void 0?[]:[{binding:3,source:i},{binding:4,source:o}]],workgroups:[X(t,1,d),1,1]}),s.releaseTemp(f)},uA=async(e,t,n,r,o)=>{let a=t.inputShapes[0],s=a[a.length-1],i=L(a.slice(0,-1)),d=`nodes (${t.node.op})`,c=Kr(t.node.attrs,d);oA(c,e.state.gpu.limits.maxComputeWorkgroupStorageSize,d);let l=Gp(s);if(c===1&&i>0&&l>0){await lA(e,i,s,l,n[0],r[1],o,r[0]);return}let u=aA(c),{pipeline:p,layout:f,roles:m}=await e.state.cache.get(u,sA(c)),g=e.writeParams(iA(i,s),q),y=X(i,1,e.state.gpu.limits.maxComputeWorkgroupsPerDimension);o.dispatch({key:u,pipeline:p,layout:f,roles:m,params:g,bindings:[{binding:1,source:n[0]},{binding:2,source:r[0]},{binding:3,source:r[1]}],workgroups:[y,1,1]})},pA=async(e,t,n,r,o)=>{let a=t.outputs[0].shape,s=a[a.length-1],i=L(a.slice(0,-1)),{pipeline:d,layout:c,roles:l}=await e.state.cache.get(Uy,X3),u=e.writeParams(Z3(i,s),q),p=X(i,Rc,e.state.gpu.limits.maxComputeWorkgroupsPerDimension);o.dispatch({key:Uy,pipeline:d,layout:c,roles:l,params:u,bindings:[{binding:1,source:n[0]},{binding:2,source:r[0]}],workgroups:[p,1,1]})},qy=async(e,t,n,r,o,a)=>{let s=t.outputs[0].shape,i=s[s.length-1],d=L(s.slice(0,-1)),c=n?vp:Fx,{pipeline:l,layout:u,roles:p}=await e.state.cache.get(c,n?xp:Ux),f=e.writeParams(_p(d,i,n),q),m=X(d,1,e.state.gpu.limits.maxComputeWorkgroupsPerDimension);a.dispatch({key:c,pipeline:l,layout:u,roles:p,params:f,bindings:[{binding:1,source:r[0]},{binding:2,source:o[0]}],workgroups:[m,1,1]})},fA=async(e,t,n,r,o)=>{let a=t.outputs[0].shape,s=Tu(t.inputShapes[1],a,{src:"masked_fill mask",out:"masked_fill output"}),i=ih(t.node.attrs,`nodes (${t.node.op})`),{pipeline:d,layout:c,roles:l}=await e.state.cache.get(zy,tA),u=e.writeParams(nA(a,s,i),nr),p=X(L(a),Pc,e.state.gpu.limits.maxComputeWorkgroupsPerDimension);o.dispatch({key:zy,pipeline:d,layout:c,roles:l,params:u,bindings:[{binding:1,source:n[0]},{binding:2,source:n[1]},{binding:3,source:r[0]}],workgroups:[p,1,1]})};var Ec=256,Ky=`flip:v1:f32:wg${Ec}`,mA=["// karume flip (static axis, f32, full-write)","struct Params {","  n: u32,","  len: u32,","  inner: u32,","}","@group(0) @binding(0) var<uniform> params: Params;","@group(0) @binding(1) var<storage, read> x: array<f32>;","@group(0) @binding(2) var<storage, read_write> out: array<f32>;","",`@compute @workgroup_size(${Ec})`,"fn main(","  @builtin(global_invocation_id) gid: vec3<u32>,","  @builtin(num_workgroups) nwg: vec3<u32>,",") {",`  let stride = nwg.x * ${Ec}u;`,"  var i = gid.x;","  while (i < params.n) {","    let tail = i % params.inner;","    let rest = i / params.inner;","    let axis = rest % params.len;","    let head = rest / params.len;","    let src = (head * params.len + (params.len - 1u - axis)) * params.inner + tail;","    out[i] = x[src];","    i = i + stride;","  }","}",""].join(`
`),gA=(e,t,n)=>{E("flip params",{outer:e,len:t,inner:n});let r=e*t*n;E("flip params",{n:r});let o=new Uint32Array(4);return o[0]=r,o[1]=t,o[2]=n,o};var Oc=256,EG=2143289344,Vy=`gather:v1:f32:i32:lastdim:wg${Oc}`,hA=`// karume gather (out[..., j] = src[..., index[..., j]], last dim fixed, f32 / index i32)
struct Dims {
  n: u32,
  cols: u32,
  src_cols: u32,
  oob: u32,
}
@group(0) @binding(0) var<uniform> dims: Dims;
@group(0) @binding(1) var<storage, read> src: array<f32>;
@group(0) @binding(2) var<storage, read> index: array<i32>;
@group(0) @binding(3) var<storage, read_write> out: array<f32>;

@compute @workgroup_size(${Oc})
fn main(
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let stride = nwg.x * ${Oc}u;
  var i = gid.x;
  while (i < dims.n) {
    let row = i / dims.cols;
    let pick = index[i];
    // an index outside the contract contaminates with NaN instead of returning another element
    // (the ruling in the kernel doc)
    if (pick < 0 || u32(pick) >= dims.src_cols) {
      out[i] = bitcast<f32>(dims.oob);
    } else {
      out[i] = src[row * dims.src_cols + u32(pick)];
    }
    i = i + stride;
  }
}
`,yA=(e,t,n)=>{if(E("gather params",{count:e,cols:t,srcCols:n}),t===0&&e!==0)throw new $(`gather params: column count 0 with element count ${e} is not a valid combination`);let r=new Uint32Array(4);return r[0]=e,r[1]=t,r[2]=n,r[3]=EG,r};var Bc=256,Hy=`pad:v1:f32:wg${Bc}`,bA=["// karume pad (last dim, constant 0, f32, full-write)","struct Params {","  n: u32,","  out_len: u32,","  in_len: u32,","  left: u32,","}","@group(0) @binding(0) var<uniform> params: Params;","@group(0) @binding(1) var<storage, read> x: array<f32>;","@group(0) @binding(2) var<storage, read_write> out: array<f32>;","",`@compute @workgroup_size(${Bc})`,"fn main(","  @builtin(global_invocation_id) gid: vec3<u32>,","  @builtin(num_workgroups) nwg: vec3<u32>,",") {",`  let stride = nwg.x * ${Bc}u;`,"  var i = gid.x;","  while (i < params.n) {","    let col = i % params.out_len;","    let row = i / params.out_len;","    // always write 0 out of range too (not a single element is left unwritten)","    var value = 0.0;","    if (col >= params.left && col < params.left + params.in_len) {","      value = x[row * params.in_len + (col - params.left)];","    }","    out[i] = value;","    i = i + stride;","  }","}",""].join(`
`),wA=(e,t,n,r)=>{E("pad params",{rows:e,in_len:t,left:n,right:r});let o=n+t+r,a=e*o;E("pad params",{out_len:o,n:a});let s=new Uint32Array(4);return s[0]=a,s[1]=o,s[2]=t,s[3]=n,s};var Cc=256,Yy=`upsample_bilinear2d:v2:nchw:f32:align_corners:wg${Cc}`,$A=`// karume upsample_bilinear2d (NCHW bilinear, align_corners=true, f32, full-write)
struct Params {
  n: u32,
  in_h: u32,
  in_w: u32,
  out_h: u32,
  out_w: u32,
  // (in - 1) / (out - 1) divided by the host in f32 (0 for an axis of output length 1)
  scale_h: f32,
  scale_w: f32,
  reserved: u32,
}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> x: array<f32>;
@group(0) @binding(2) var<storage, read_write> out: array<f32>;

@compute @workgroup_size(${Cc})
fn main(
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let stride = nwg.x * ${Cc}u;
  let out_hw = params.out_h * params.out_w;
  let in_hw = params.in_h * params.in_w;
  var i = gid.x;
  while (i < params.n) {
    // N and C take no part in the interpolation, so they fold into one plane index (rank is not
    // carried in params).
    let ox = i % params.out_w;
    let oy = (i / params.out_w) % params.out_h;
    let plane = i / out_hw;

    let ry = params.scale_h * f32(oy);
    let y0 = min(u32(ry), params.in_h - 1u);
    var y1 = y0;
    if (y0 + 1u < params.in_h) {
      y1 = y0 + 1u;
    }
    let ly1 = ry - f32(y0);
    let ly0 = 1.0 - ly1;

    let rx = params.scale_w * f32(ox);
    let x0 = min(u32(rx), params.in_w - 1u);
    var x1 = x0;
    if (x0 + 1u < params.in_w) {
      x1 = x0 + 1u;
    }
    let lx1 = rx - f32(x0);
    let lx0 = 1.0 - lx1;

    let row0 = plane * in_hw + y0 * params.in_w;
    let row1 = plane * in_hw + y1 * params.in_w;
    out[i] = ly0 * (lx0 * x[row0 + x0] + lx1 * x[row0 + x1])
      + ly1 * (lx0 * x[row1 + x0] + lx1 * x[row1 + x1]);
    i = i + stride;
  }
}
`,kA=(e,t)=>t>1?Math.fround((e-1)/(t-1)):0,vA=(e,t,n,r,o)=>{E("upsample_bilinear2d params",{n:e,heightIn:t,widthIn:n,heightOut:r,widthOut:o});for(let[d,c]of Object.entries({heightIn:t,widthIn:n,heightOut:r,widthOut:o}))if(c===0)throw new $(`upsample_bilinear2d params: ${d} must be at least 1`);let a=r*o;if(e%a!==0)throw new $(`upsample_bilinear2d params: n ${e} is not an integer multiple of the output plane ${r}\xD7${o}`);let s=new Uint32Array([e,t,n,r,o,0,0,0]),i=new Float32Array(s.buffer);return i[5]=kA(t,r),i[6]=kA(n,o),s};var Xp=async(e,t,n,r,o,a)=>{let s=t.inputShapes[0],i=t.outputs[0].shape,d=`nodes (${t.node.op})`,c=n==="permute"?Gd(s,Mo(t.node.attrs,d)):n==="expand"?Tu(s,i):n==="slice"?jS(s):qS(s),l=0;if(n==="slice"){let{dim:b,start:k}=Gn(t.node.attrs,d);l=zS(s,b,k)}let u={dtype:t.outputs[0].dtype},p=Id(u),{pipeline:f,layout:m,roles:g}=await e.state.cache.get(p,Nd(u)),y=e.writeParams(Md(i,c,l),nr),h=X(L(i),Wo,e.state.gpu.limits.maxComputeWorkgroupsPerDimension);a.dispatch({key:p,pipeline:f,layout:m,roles:g,params:y,bindings:[{binding:1,source:r[0]},{binding:2,source:o[0]}],workgroups:[h,1,1]})},SA=async(e,t,n,r,o)=>{let a=t.outputs[0].shape,s=`nodes (${t.node.op})`,i=Sr(t.node.attrs,s),d=QS(a),c={dtype:t.outputs[0].dtype},l=VS(c),{pipeline:u,layout:p,roles:f}=await e.state.cache.get(l,HS(c)),m=0;for(let[g,y]of n.entries()){let h=t.inputShapes[g],b=e.writeParams(YS(h,d,XS(a,i,m)),nr),k=X(L(h),Td,e.state.gpu.limits.maxComputeWorkgroupsPerDimension);o.dispatch({key:l,pipeline:u,layout:p,roles:f,params:b,bindings:[{binding:1,source:y},{binding:2,source:r[0]}],workgroups:[k,1,1]}),m+=h[i]}if(m!==a[i])throw new w(`${s}: the cat writes do not cover the whole output (axis ${i}: ${m} / output ${a[i]})`)},xA=async(e,t,n,r,o)=>{let a=t.inputShapes[0],s=t.outputs[0].shape,{left:i,right:d}=vd(t.node.attrs,`nodes (${t.node.op})`),{pipeline:c,layout:l,roles:u}=await e.state.cache.get(Hy,bA),p=e.writeParams(wA(L(a.slice(0,-1)),a[a.length-1],i,d),q),f=X(L(s),Bc,e.state.gpu.limits.maxComputeWorkgroupsPerDimension);o.dispatch({key:Hy,pipeline:c,layout:l,roles:u,params:p,bindings:[{binding:1,source:n[0]},{binding:2,source:r[0]}],workgroups:[f,1,1]})},_A=async(e,t,n,r,o)=>{let a=t.outputs[0].shape,s=Oa(t.node.attrs,`nodes (${t.node.op})`),{pipeline:i,layout:d,roles:c}=await e.state.cache.get(Ky,mA),l=e.writeParams(gA(L(a.slice(0,s)),a[s],L(a.slice(s+1))),q),u=X(L(a),Ec,e.state.gpu.limits.maxComputeWorkgroupsPerDimension);o.dispatch({key:Ky,pipeline:i,layout:d,roles:c,params:l,bindings:[{binding:1,source:n[0]},{binding:2,source:r[0]}],workgroups:[u,1,1]})},AA=async(e,t,n,r,o)=>{let a=t.inputShapes[0],s=t.outputs[0].shape,{pipeline:i,layout:d,roles:c}=await e.state.cache.get(Yy,$A),l=e.writeParams(vA(L(s),a[2],a[3],s[2],s[3]),q),u=X(L(s),Cc,e.state.gpu.limits.maxComputeWorkgroupsPerDimension);o.dispatch({key:Yy,pipeline:i,layout:d,roles:c,params:l,bindings:[{binding:1,source:n[0]},{binding:2,source:r[0]}],workgroups:[u,1,1]})},RA=async(e,t,n,r,o)=>{let a=t.inputShapes[0],s=t.outputs[0].shape,i=L(s),{pipeline:d,layout:c,roles:l}=await e.state.cache.get(Vy,hA),u=e.writeParams(yA(i,s[s.length-1],a[a.length-1]),q),p=X(i,Oc,e.state.gpu.limits.maxComputeWorkgroupsPerDimension);o.dispatch({key:Vy,pipeline:d,layout:c,roles:l,params:u,bindings:[{binding:1,source:n[0]},{binding:2,source:n[1]},{binding:3,source:r[0]}],workgroups:[p,1,1]})};var Tc=256,Qy=4,OG=2143289344,BG=(e,t)=>e==="i4"?`
      // the group scale depends on the quantized axis (column) \u2014 one element per thread, so it is
      // read per element, not hoisted
      let ${at} = wscale[u32(pick) * (dims.hidden >> ${t}u) + (col >> ${t}u)];`:Lt(e,"u32(pick)","      "),PA=(e,t)=>(vt("embedding",e,t),`embedding:v1:f32:i32:wg${Tc}${Ve(e)}${Vt(t)}`),EA=(e,t)=>`// karume embedding (out[..., h] = weight[index[...], h], f32 / index i32${St(e)})
struct Dims {
  n: u32,
  hidden: u32,
  vocab: u32,
  oob: u32,
}
@group(0) @binding(0) var<uniform> dims: Dims;
@group(0) @binding(1) var<storage, read> weight: array<${cn(e)}>;
@group(0) @binding(2) var<storage, read> index: array<i32>;
@group(0) @binding(3) var<storage, read_write> out: array<f32>;
${ln("weight",e,Qy)}
@compute @workgroup_size(${Tc})
fn main(
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let stride = nwg.x * ${Tc}u;
  var i = gid.x;
  while (i < dims.n) {
    let row = i / dims.hidden;
    let col = i % dims.hidden;
    let pick = index[row];
    // an index outside the contract contaminates with NaN instead of returning another row (the
    // ruling in the kernel doc)
    if (pick < 0 || u32(pick) >= dims.vocab) {
      out[i] = bitcast<f32>(dims.oob);
    } else {${BG(e,vt("embedding",e,t))}
      out[i] = ${pt("weight",e,"u32(pick) * dims.hidden + col",at)};
    }
    i = i + stride;
  }
}
`,OA=(e,t,n,r)=>{if(E("embedding params",{count:e,hidden:t,vocab:n}),E("embedding params",{"vocab * hidden":n*t}),t===0&&e!==0)throw new $(`embedding params: hidden 0 with element count ${e} is not a valid combination`);if(r!==void 0&&t%r!==0)throw new $(`embedding params: hidden=${t} is not divisible by group_size ${r}`);let o=new Uint32Array(4);return o[0]=e,o[1]=t,o[2]=n,o[3]=OG,o};var Zp=32,Jp=5,Xy=6,Jo=4,ef=8,CG=[8,4,2,1],IA=()=>CG.filter(e=>e<=ef),TG=64,IG=2143289344,Ic=e=>e==="f32"?4:32,tf=e=>e!=="f32",NA=(e,t)=>vt("expert_linear",tf(e)?"i4":"f32",t),NG=e=>e==="f32"?"":e==="i4"?":wi4":":wi4h",GG=768,GA=(e,t,n)=>t>1&&t<=GG&&n/Ic(e)>=TG,MA=(e,t,n=!1,r=!1)=>`expert_linear:v1:f32:i32:c${Zp}u${Jo}${NG(e)}${Vt(t)}${r?`:rows${ef}`:""}${n?":pool":""}`,MG=e=>e==="i4"?`
@group(0) @binding(${Jp}) var<storage, read> wscale: array<f32>;`:e==="i4f16"?`
@group(0) @binding(${Jp}) var<storage, read> wscale: array<u32>;

// step s of an f16 scale: half s % 2 of word s / 2, widened to f32 (exact)
fn step_at(s: u32) -> f32 {
  let pair = unpack2x16float(wscale[s >> 1u]);
  return select(pair.x, pair.y, (s & 1u) == 1u);
}`:"",BA=(e,t,n,r)=>{let o=Ic(e),a=`scale_base + ((unit${t} * ${o}u) >> ${r}u)`,s=e==="i4"?`
      let ws${t} = wscale[${a}];`:e==="i4f16"?`
      let ws${t} = step_at(${a});`:"";return`      let unit${t} = ${n};
      let pw${t} = w[row_base + unit${t}];${s}
      let xq${t} = x_base + unit${t} * ${o/4}u;`},CA=(e,t)=>Bo(e==="f32"?"f32":"i4",t).split(`
`).map(n=>`  ${n}`).join(`
`),LG=e=>`
// One weight word's multiply-adds onto \`initial\`, in the one-row form's element order and spelling
fn expert_word(pwa: vec4<${e==="f32"?"f32":"u32"}>, xqa: u32${tf(e)?", wsa: f32":""}, initial: f32) -> f32 {
  var acc = initial;
${Bo(e==="f32"?"f32":"i4","a")}
  return acc;
}`,TA=(e,t,n,r)=>{let o=Ic(e),a=`scale_base + ((unit${t} * ${o}u) >> ${r}u)`,s=e==="i4"?`
              let ws${t} = wscale[${a}];`:e==="i4f16"?`
              let ws${t} = step_at(${a});`:"";return`              let unit${t} = ${n};
              let pw${t} = w[row_base + unit${t}];${s}
              let xo${t} = unit${t} * ${o/4}u;`},LA=(e,t,n)=>`              acc${n} = expert_word(pw${t}, xr${n} + xo${t}${tf(e)?`, ws${t}`:""}, acc${n});`,DG=(e,t,n)=>Array.from({length:n},(r,o)=>LA(e,t,o)).join(`
`),FG=(e,t,n)=>{let r=a=>Array.from({length:n},(s,i)=>a(i)).join(`
`),o=Array.from({length:Jo},(a,s)=>`${s}`);return`          for (; count - start >= ${n}u; start = start + ${n}u) {
${r(a=>`            let m${a} = members[start + ${a}u];`)}
${r(a=>`            let xr${a} = select(m${a}, m${a} / dims.picks, dims.shared_x == 1u) * quads;`)}
${r(a=>`            var acc${a} = 0.0;`)}
            var unit = 0u;
            for (; unit + ${Jo}u <= units; unit = unit + ${Jo}u) {
${o.map(a=>TA(e,a,`unit + ${a}u`,t)).join(`
`)}
${o.map(a=>DG(e,a,n)).join(`
`)}
            }
${r(a=>`            for (var left${a} = unit; left${a} < units; left${a} = left${a} + 1u) {
${TA(e,"t",`left${a}`,t)}
${LA(e,"t",a)}
            }`)}
${r(a=>`            out[m${a} * dims.n + col] = acc${a};`)}
          }`},WG=(e,t,n)=>`      // The rows that picked this expert share the walk of its weight row, in the thread of the
      // first of them: a row that an earlier row leads is written by that row's thread
      var leads = true;
      for (var earlier = 0u; earlier < row; earlier = earlier + 1u) {
        if (index[earlier] == pick) {
          leads = false;
          break;
        }
      }
      if (leads) {
        let row_base = wrow * units;${n.replace(`
      `,`
        `)}
        var next = row;
        while (next < dims.rows) {
          var members: array<u32, ${ef}>;
          var count = 0u;
          while (next < dims.rows && count < ${ef}u) {
            if (index[next] == pick) {
              members[count] = next;
              count = count + 1u;
            }
            next = next + 1u;
          }
          var start = 0u;
${IA().map(r=>FG(e,t,r)).join(`
`)}
        }
      }`,UG=`    let pick = index[row];
    // an id outside [0, E) breaks the planner's invariant: NaN instead of another expert's row
    if (pick < 0 || u32(pick) >= dims.experts) {
      out[row * dims.n + col] = bitcast<f32>(dims.oob);
    } else {
      let wrow = u32(pick) * dims.n + col;`,jG=`    let pick = index[row];
    let known = pick >= 0 && u32(pick) < dims.experts;
    // the pick's slot in the pool, -1 when its expert is not resident (read only for an id in range)
    var slot = -1;
    if (known) {
      slot = table[u32(pick)];
    }
    // an id outside [0, E) or a slot outside [0, K) breaks an invariant: NaN instead of another row
    if (!known || slot >= i32(dims.slots)) {
      out[row * dims.n + col] = bitcast<f32>(dims.oob);
    } else if (slot < 0) {
      // not resident: contributes 0, and the host runs the row again once the expert is loaded
      out[row * dims.n + col] = 0.0;
    } else {
      let wrow = u32(slot) * dims.n + col;`,DA=(e,t,n=!1,r=!1)=>{let o=NA(e,t),a=Ic(e),s=Array.from({length:Jo},(p,f)=>`${f}`),i=s.map(p=>BA(e,p,`unit + ${p}u`,o)).join(`
`),d=s.map(p=>CA(e,p)).join(`
`),c=tf(e)?`
      let scale_base = wrow * (dims.k >> ${o}u);`:"",l=e==="f32"?"":e==="i4"?", i4 weight storage":", i4 weight storage with f16 steps",u=`      let row_base = wrow * units;${c}
      let x_base = select(row, row / dims.picks, dims.shared_x == 1u) * quads;
      var acc = 0.0;
      var unit = 0u;
      // Issue the prefetched words first, then the multiply-adds; words stay in ascending order,
      // so the addition order per output does not depend on the prefetch count
      for (; unit + ${Jo}u <= units; unit = unit + ${Jo}u) {
${i}
${d}
      }
      for (; unit < units; unit = unit + 1u) {
${BA(e,"t","unit",o)}
${CA(e,"t")}
      }
      out[row * dims.n + col] = acc;`;return`// karume expert_linear (y[t, j] = weight[index[t, j]] \xB7 x[t (, j)], f32${l}, ${Zp} cols / wg, ${Jo} words prefetched${r?`, the rows of an expert grouped ${IA().join(" / ")} to a walk`:""})
struct Dims {
  rows: u32,
  n: u32,
  k: u32,
  picks: u32,
  shared_x: u32,
  experts: u32,
  oob: u32,
  ${n?"slots":"pad"}: u32,
}
@group(0) @binding(0) var<uniform> dims: Dims;
@group(0) @binding(1) var<storage, read> x: array<vec4<f32>>;
@group(0) @binding(2) var<storage, read> index: array<i32>;
// Row starts are 16 B aligned because k % ${a} == 0 (guaranteed by expertLinearParams)
@group(0) @binding(3) var<storage, read> w: array<vec4<${e==="f32"?"f32":"u32"}>>;
@group(0) @binding(4) var<storage, read_write> out: array<f32>;${MG(e)}${n?`
@group(0) @binding(${Xy}) var<storage, read> table: array<i32>;`:""}${r?LG(e):""}

@compute @workgroup_size(${Zp})
fn main(
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let col = gid.x;
  // No shared memory and no barrier, so edge workgroups may return early
  if (col >= dims.n) {
    return;
  }
  let units = dims.k / ${a}u;
  let quads = dims.k / 4u;
  var row = gid.y;
  while (row < dims.rows) {
${n?jG:UG}
${r?WG(e,o,c):u}
    }
    row = row + nwg.y;
  }
}
`},FA=(e,t,n)=>{let{tokens:r,picks:o,n:a,k:s,experts:i,sharedX:d,slots:c}=t;if(E("expert_linear params",{tokens:r,picks:o,n:a,k:s,experts:i,slots:c??0}),c!==void 0&&(c<1||c>i))throw new $(`expert_linear params: ${c} pool slots for ${i} experts (1 to E)`);let l=c??i,u=NA(e,n),p=Ic(e);if(o<1||i<1||a<1||s<1)throw new $(`expert_linear params: picks ${o}, experts ${i}, n ${a} and k ${s} must be at least 1`);if(s%p!==0||u!==void 0&&s%(1<<u)!==0)throw new $(`expert_linear params: k ${s} is not a multiple of the word (${p})${u===void 0?"":` and of the group (${1<<u})`}`);let f=r*o,m=2**32;if([f*a,(d?r:f)*(s/4),l*a*(s/p),u===void 0?0:l*a*(s>>u)].some(h=>h>=m))throw new $(`expert_linear params: an index of the shape (tokens ${r}, picks ${o}, n ${a}, k ${s}, experts ${i}) exceeds u32`);let y=new Uint32Array(8);return y[0]=f,y[1]=a,y[2]=s,y[3]=o,y[4]=d?1:0,y[5]=i,y[6]=IG,y[7]=c??0,y},WA=(e,t,n)=>{let r=Math.ceil(t/Zp);if(r>n)throw new $(`expert_linear dispatch: ${r} column workgroups exceed the device limit ${n}`);return[r,Math.max(1,Math.min(e,n)),1]};var UA=(e,t,n)=>`matmul:v2:f32:${Mr(e,t,n,Cn("matmul",e))}`,jA=(e,t,n)=>ft({op:"matmul",v4:e,rows:t,geometry:n}),zA=(e,t,n)=>{let r=Ce("matmul",e,t,n);return E("matmul params",{"m * k":e*n,"k * n":n*t,"m * n":e*t}),r};var qA=async(e,t,n,r,o)=>{let[a,s]=t.inputShapes,[i,d]=a,c=s[1],l=un(d,c),u=rd(e.state.geometryProfile,{m:i,n:c,k:d,batch:1}),p=UA(l,i,u),{pipeline:f,layout:m,roles:g}=await e.state.cache.get(p,jA(l,i,u)),y=e.writeParams(zA(i,c,d),q),h=e.state.gpu.limits.maxComputeWorkgroupsPerDimension,b=`matmul [${a.join(",")}] \xD7 [${s.join(",")}]`;o.dispatch({key:p,pipeline:f,layout:m,roles:g,params:y,bindings:[{binding:1,source:n[0]},{binding:2,source:n[1]},{binding:3,source:r[0]}],workgroups:[D(c,Q(u),h,b),D(i,Y(u),h,b),1]})},KA=async(e,t,n,r,o)=>{let[a,s]=t.inputShapes,[i,d,c]=a,l=s[2],u=un(c,l),p=rd(e.state.geometryProfile,{m:d,n:l,k:c,batch:i}),f=lc(u,d,void 0,p),{pipeline:m,layout:g,roles:y}=await e.state.cache.get(f,uc(u,d,void 0,p)),h=e.writeParams(pc(d,l,c,i),q),b=e.state.gpu.limits.maxComputeWorkgroupsPerDimension,k=`bmm [${a.join(",")}] \xD7 [${s.join(",")}]`;o.dispatch({key:f,pipeline:m,layout:g,roles:y,params:h,bindings:[{binding:1,source:n[0]},{binding:2,source:n[1]},{binding:3,source:r[0]}],workgroups:[D(l,Q(p),b,k),D(d,Y(p),b,k),D(i,1,b,k)]})},VA=async(e,t,n,r,o,a,s)=>{let[i,d]=t.inputShapes,c=d[0],l=d[1],u=L(i.slice(0,-1)),p=e.weightStorage(t),f=p==="i4"?e.weightGroupSize(t):void 0,m=_0({plan:t,weightStorage:p,groupSize:f,knobs:e.state,linearGemv:e.state.geometryProfile.linearGemv,packed:a,prologue:s}),g=np(m,{x:i,weight:d,m:u,n:c,k:l,weightStorage:p,groupSize:f,packedScale:a?.scale,prologue:s,geometryProfile:e.state.geometryProfile,linearI8a8Dot:e.state.linearI8a8Dot});await zG(e,t,n,r,o,g)},zG=async(e,t,n,r,o,a)=>{let{limits:s}=e.state.gpu,i=s.maxComputeWorkgroupsPerDimension,d=a.temps.map(l=>{if(l>s.maxStorageBufferBindingSize)throw new w(`${a.where}: a temporary of ${l} bytes exceeds the device's storage binding limit ${s.maxStorageBufferBindingSize}`);return o.allocTemp(l)}),c=l=>l==="x"?n[0]:l==="weight"?n[1]:l==="bias"?n[2]:l==="out"?r[0]:d[l.temp];for(let{key:l,wgsl:u,params:p,bindings:f,grid:m}of a.dispatches){let{pipeline:g,layout:y,roles:h}=await e.state.cache.get(l,u());o.dispatch({key:l,pipeline:g,layout:y,roles:h,params:e.writeParams(p,q),bindings:f.flatMap(({binding:b,operand:k})=>k==="weightScale"?e.weightScaleBindings(t,b):[{binding:b,source:c(k)}]),workgroups:m.kind==="tiled"?[D(m.axes[0].items,m.axes[0].tile,i,a.where),D(m.axes[1].items,m.axes[1].tile,i,a.where),D(m.axes[2].items,m.axes[2].tile,i,a.where)]:[X(m.items,m.workgroupSize,i),1,1]})}for(let l of d.toReversed())o.releaseTemp(l)},HA=async(e,t,n,r,o)=>{let a=t.inputShapes[0],s=L(t.outputs[0].shape),i=e.weightStorage(t),d=i==="i4"?e.weightGroupSize(t):void 0,c=PA(i,d),{pipeline:l,layout:u,roles:p}=await e.state.cache.get(c,EA(i,d)),f=e.writeParams(OA(s,a[1],a[0],d),q),m=X(s,Tc,e.state.gpu.limits.maxComputeWorkgroupsPerDimension);o.dispatch({key:c,pipeline:l,layout:u,roles:p,params:f,bindings:[{binding:1,source:n[0]},{binding:2,source:n[1]},{binding:3,source:r[0]},...e.weightScaleBindings(t,Qy)],workgroups:[m,1,1]})},YA=async(e,t,n,r,o)=>{let[a,s,i]=t.inputShapes,[d,c]=s,[l,u,p]=i,f=e.expertLinearStorage(t),m=f==="f32"?void 0:e.weightGroupSize(t),g=e.expertTable(t),y=g!==void 0,h=GA(f,d,p),b=MA(f,m,y,h),{pipeline:k,layout:x,roles:v}=await e.state.cache.get(b,DA(f,m,y,h)),S=e.writeParams(FA(f,{tokens:d,picks:c,n:u,k:p,experts:l,sharedX:a.length===2,...g===void 0?{}:{slots:g.slots}},m),q);o.dispatch({key:b,pipeline:k,layout:x,roles:v,params:S,bindings:[{binding:1,source:n[0]},{binding:2,source:n[1]},{binding:3,source:n[2]},{binding:4,source:r[0]},...e.weightScaleBindings(t,Jp),...g===void 0?[]:[{binding:Xy,source:{kind:"resident",buffer:g.table}}]],workgroups:WA(d*c,u,e.state.gpu.limits.maxComputeWorkgroupsPerDimension)})};var QA=async(e,t,n,r,o)=>{let a=t.outputs[0].shape,s=a[a.length-1],i=L(a.slice(0,-1)),{eps:d}=Lo(t.node.attrs,`nodes (${t.node.op})`),{pipeline:c,layout:l,roles:u}=await e.state.cache.get(Kh,V0),p=e.writeParams(Ks(i,s,d),q),f=X(i,1,e.state.gpu.limits.maxComputeWorkgroupsPerDimension);o.dispatch({key:Kh,pipeline:c,layout:l,roles:u,params:p,bindings:[...n.map((m,g)=>({binding:g+1,source:m})),{binding:4,source:r[0]}],workgroups:[f,1,1]})},XA=async(e,t,n,r,o)=>{let[a,s,i]=n,{groups:d,eps:c}=Ca(t.node.attrs,`nodes (${t.node.op})`),l=Mu(t.outputs[0].shape,d),u=e.state.gpu.limits.maxComputeWorkgroupsPerDimension,[p,f,m]=await Promise.all([e.state.cache.get(wh,n1),e.state.cache.get(kh,r1),e.state.cache.get($h,o1)]),g=Lu(l),y=o.allocTemp(g.partials),h=o.allocTemp(g.stats),b=X(l.rows*l.chunks,1,u),k=X(l.rows,1,u);for(let x of[0,1])o.dispatch({key:wh,...p,params:e.writeParams(a1(l,x),q),bindings:[{binding:1,source:a},{binding:2,source:h},{binding:3,source:y}],workgroups:[b,1,1]}),o.dispatch({key:kh,...f,params:e.writeParams(s1(l,x,c),q),bindings:[{binding:1,source:y},{binding:2,source:h}],workgroups:[k,1,1]});o.releaseTemp(y),o.dispatch({key:$h,...m,params:e.writeParams(i1(l),q),bindings:[{binding:1,source:a},{binding:2,source:h},{binding:3,source:s},{binding:4,source:i},{binding:5,source:r[0]}],workgroups:[X(l.count,Rt,u),1,1]}),o.releaseTemp(h)},ZA=async(e,t,n,r,o,a)=>{let s=L(t.outputs[0].shape),i=Yn(t.node.attrs,`nodes (${t.node.op})`);if(a!==void 0&&a.role!=="write")throw new w(`static_quantize: the packed activation role '${a.role}' does not occur for this op`);let d=a!==void 0,c=d?D$:G$,{pipeline:l,layout:u,roles:p}=await e.state.cache.get(c,d?F$:M$),f=e.writeParams(d?L$(s,i):Dr(s,i),q);o.dispatch({key:c,pipeline:l,layout:u,roles:p,params:f,bindings:[{binding:1,source:n[0]},{binding:2,source:r[0]}],workgroups:[X(s,pn,e.state.gpu.limits.maxComputeWorkgroupsPerDimension),1,1]})},JA=async(e,t,n,r,o)=>{let a=t.outputs[0].shape,s=a[a.length-1],i=L(a.slice(0,-1)),d=qr(t.node.attrs,`nodes (${t.node.op})`),c=bp(s,e.state.rmsNormReduce),l=c==="workgroup128"?yx:c==="subgroup32"?kp():Jh(s),u=c==="workgroup128"?bx:c==="subgroup32"?$p():vx(s),{pipeline:p,layout:f,roles:m}=await e.state.cache.get(l,u),g=e.writeParams(wp(i,s,d),q),y=X(i,1,e.state.gpu.limits.maxComputeWorkgroupsPerDimension);o.dispatch({key:l,pipeline:p,layout:f,roles:m,params:g,bindings:[...n.map((h,b)=>({binding:b+1,source:h})),{binding:3,source:r[0]}],workgroups:[y,1,1]})};var Nc=256,nf=5,eR=e=>{if(e==="i2")throw new $("convolution: i2 weight storage is not supported (the only i2 execution paths are linear / embedding)");if(e==="i4")throw new $("conv1d direct kernel: i4 weight storage is not supported \u2014 i4 conv1d is limited to the implicit GEMM with groups == 1")},tR=e=>(eR(e),`conv1d:v2:f32:direct:wg${Nc}${Ve(e)}`),nR=(e,t,n)=>e%4===0&&t%4===0&&n===1,rR=(e,t,n=Bt,r)=>{vt("conv1d igemm",e,r);let o=Ht(n);return`conv1d:v4:f32:igemm${Y(o)}x${Q(o)}${t?"v4":""}:wg${o.wgX}x${o.wgY}${Ve(e)}${Vt(r)}`},oR=(e,t,n=Bt,r)=>ft({op:"conv1d",v4:t,weight:e,mTile:n,weightGroupShift:vt("conv1d igemm",e,r)}),aR=e=>(eR(e),`// karume conv1d (x[B,Cin,L] * W[Cout,Cin/groups,K] + b[Cout], f32${St(e)}, direct convolution)
struct Dims {
  n: u32,
  batch: u32,
  channels_in: u32,
  channels_out: u32,
  length_in: u32,
  length_out: u32,
  kernel: u32,
  stride: u32,
  padding: u32,
  dilation: u32,
  groups: u32,
}
@group(0) @binding(0) var<uniform> dims: Dims;
@group(0) @binding(1) var<storage, read> x: array<f32>;
@group(0) @binding(2) var<storage, read> w: array<${cn(e)}>;
@group(0) @binding(3) var<storage, read> bias: array<f32>;
@group(0) @binding(4) var<storage, read_write> out: array<f32>;
${ln("w",e,nf)}
@compute @workgroup_size(${Nc})
fn main(
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let step = nwg.x * ${Nc}u;
  // The contract check (src/ops.ts) guarantees groups divides Cin / Cout \u2014 the division is exact.
  let in_per_group = dims.channels_in / dims.groups;
  let out_per_group = dims.channels_out / dims.groups;
  var i = gid.x;
  while (i < dims.n) {
    let plane = dims.channels_out * dims.length_out;
    let b = i / plane;
    let rest = i % plane;
    let oc = rest / dims.length_out;
    let ox = rest % dims.length_out;
    // the start position on the input side is signed (it goes negative by the padding)
    let origin = i32(ox * dims.stride) - i32(dims.padding);
    // the weight's second axis is Cin/groups \u2014 indexed by the relative number within the group
    let group_index = oc / out_per_group;
    let ic_base = group_index * in_per_group;${Lt(e,"oc","    ")}
    var acc = bias[oc];
    for (var ic_rel = 0u; ic_rel < in_per_group; ic_rel = ic_rel + 1u) {
      let x_base = (b * dims.channels_in + ic_base + ic_rel) * dims.length_in;
      let w_base = (oc * in_per_group + ic_rel) * dims.kernel;
      for (var k = 0u; k < dims.kernel; k = k + 1u) {
        let ix = origin + i32(k * dims.dilation);
        // the padding region is zero-filled \u2014 skipped rather than added
        if (ix >= 0 && u32(ix) < dims.length_in) {
          acc = acc + x[x_base + u32(ix)] * ${pt("w",e,"w_base + k",at)};
        }
      }
    }
    out[i] = acc;
    i = i + step;
  }
}
`),sR=e=>{let t={batch:e.batch,channels_in:e.channelsIn,channels_out:e.channelsOut,length_in:e.lengthIn,length_out:e.lengthOut,kernel:e.kernel,stride:e.stride,padding:e.padding,dilation:e.dilation,groups:e.groups};E("conv1d params",t);let n=Object.values(t);if(e.stride<1||e.kernel<1||e.dilation<1||e.groups<1)throw new $(`conv1d params: stride / kernel / dilation / groups must be positive integers (${e.stride}, ${e.kernel}, ${e.dilation}, ${e.groups})`);let r=[["batch",e.batch],["channels_in",e.channelsIn],["channels_out",e.channelsOut],["length_in",e.lengthIn],["length_out",e.lengthOut]];for(let[o,a]of r)if(a<1)throw new $(`conv1d params: ${o} must be a positive integer (${a})`);if(Xr("conv1d params","l",e.lengthIn,e.padding),e.channelsIn%e.groups!==0||e.channelsOut%e.groups!==0)throw new $(`conv1d params: groups ${e.groups} does not divide Cin ${e.channelsIn} / Cout ${e.channelsOut}`);return xr("conv1d params",{input:e.batch*e.channelsIn*e.lengthIn,output:e.batch*e.channelsOut*e.lengthOut,weight:e.channelsOut*(e.channelsIn/e.groups)*e.kernel}),n},iR=e=>{let t=sR(e),n=e.batch*e.channelsOut*e.lengthOut;E("conv1d params",{n});let r=new Uint32Array(12);return r[0]=n,t.forEach((o,a)=>{r[a+1]=o}),r},dR=e=>{if(sR(e),e.groups!==1)throw new $(`conv1d igemm params: groups must be 1 (${e.groups})`);let t=e.channelsIn*e.kernel;E("conv1d igemm params",{k:t});let n=new Uint32Array(12);return n[0]=e.channelsOut,n[1]=e.lengthOut,n[2]=t,[e.channelsIn,e.lengthIn,e.kernel,e.stride,e.padding,e.dilation].forEach((r,o)=>{n[o+3]=r}),n};var Gc=256,rf=5,cR=e=>{if(e==="i2")throw new $("convolution: i2 weight storage is not supported (the only i2 execution paths are linear / embedding)");if(e==="i4")throw new $("conv2d direct kernel: i4 weight storage is not supported \u2014 the only i4 execution paths are linear / embedding / the implicit GEMM of conv1d(groups==1)")},lR=e=>(cR(e),`conv2d:v1:f32:direct:wg${Gc}${Ve(e)}`),uR=(e,t,n)=>e%4===0&&t%4===0&&n===1,pR=(e,t,n=Bt,r)=>{let o=r??Ht(n);return`conv2d:v3:f32:igemm${Y(o)}x${Q(o)}${t?"v4":""}:wg${o.wgX}x${o.wgY}${Ve(e)}${Cn("conv2d",t)&&o.form!==void 0?`:${o.form}`:""}${hs(o,t)?":dec":""}`},fR=(e,t,n=Bt,r)=>ft({op:"conv2d",v4:t,weight:e,mTile:n,geometry:r}),of=e=>{let t=e%Bt;return t>=1&&t<=ya?ya:Bt},mR=e=>(cR(e),`// karume conv2d (x[B,Cin,H,W] * W[Cout,Cin/groups,Kh,Kw] + b[Cout], f32${St(e)}, direct convolution)
struct Dims {
  n: u32,
  batch: u32,
  channels_in: u32,
  channels_out: u32,
  height_in: u32,
  width_in: u32,
  height_out: u32,
  width_out: u32,
  kernel_h: u32,
  kernel_w: u32,
  stride_h: u32,
  stride_w: u32,
  padding_h: u32,
  padding_w: u32,
  dilation_h: u32,
  dilation_w: u32,
  groups: u32,
}
@group(0) @binding(0) var<uniform> dims: Dims;
@group(0) @binding(1) var<storage, read> x: array<f32>;
@group(0) @binding(2) var<storage, read> w: array<${cn(e)}>;
@group(0) @binding(3) var<storage, read> bias: array<f32>;
@group(0) @binding(4) var<storage, read_write> out: array<f32>;
${ln("w",e,rf)}
@compute @workgroup_size(${Gc})
fn main(
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let step = nwg.x * ${Gc}u;
  // The contract check (src/ops.ts) guarantees groups divides Cin / Cout \u2014 the division is exact.
  let in_per_group = dims.channels_in / dims.groups;
  let out_per_group = dims.channels_out / dims.groups;
  var i = gid.x;
  while (i < dims.n) {
    let plane = dims.height_out * dims.width_out;
    let chunk = dims.channels_out * plane;
    let b = i / chunk;
    let rest = i % chunk;
    let oc = rest / plane;
    let pixel = rest % plane;
    let oy = pixel / dims.width_out;
    let ox = pixel % dims.width_out;
    // the start position on the input side is signed (it goes negative by the padding)
    let origin_y = i32(oy * dims.stride_h) - i32(dims.padding_h);
    let origin_x = i32(ox * dims.stride_w) - i32(dims.padding_w);
    // the weight's second axis is Cin/groups \u2014 indexed by the relative number within the group
    let group_index = oc / out_per_group;
    let ic_base = group_index * in_per_group;${Lt(e,"oc","    ")}
    var acc = bias[oc];
    for (var ic_rel = 0u; ic_rel < in_per_group; ic_rel = ic_rel + 1u) {
      let x_base = (b * dims.channels_in + ic_base + ic_rel) * dims.height_in * dims.width_in;
      let w_base = (oc * in_per_group + ic_rel) * dims.kernel_h * dims.kernel_w;
      for (var kh = 0u; kh < dims.kernel_h; kh = kh + 1u) {
        let iy = origin_y + i32(kh * dims.dilation_h);
        // the padding region is zero-filled \u2014 skipped rather than added
        if (iy < 0 || u32(iy) >= dims.height_in) {
          continue;
        }
        let row_base = x_base + u32(iy) * dims.width_in;
        let w_row = w_base + kh * dims.kernel_w;
        for (var kw = 0u; kw < dims.kernel_w; kw = kw + 1u) {
          let ix = origin_x + i32(kw * dims.dilation_w);
          if (ix >= 0 && u32(ix) < dims.width_in) {
            acc = acc + x[row_base + u32(ix)] * ${pt("w",e,"w_row + kw",at)};
          }
        }
      }
    }
    out[i] = acc;
    i = i + step;
  }
}
`),gR=e=>{let t={batch:e.batch,channels_in:e.channelsIn,channels_out:e.channelsOut,height_in:e.heightIn,width_in:e.widthIn,height_out:e.heightOut,width_out:e.widthOut,kernel_h:e.kernelH,kernel_w:e.kernelW,stride_h:e.strideH,stride_w:e.strideW,padding_h:e.paddingH,padding_w:e.paddingW,dilation_h:e.dilationH,dilation_w:e.dilationW,groups:e.groups};E("conv2d params",t);let n=Object.values(t),r=[["batch",e.batch],["channels_in",e.channelsIn],["channels_out",e.channelsOut],["height_in",e.heightIn],["width_in",e.widthIn],["height_out",e.heightOut],["width_out",e.widthOut],["stride_h",e.strideH],["stride_w",e.strideW],["kernel_h",e.kernelH],["kernel_w",e.kernelW],["dilation_h",e.dilationH],["dilation_w",e.dilationW],["groups",e.groups]];for(let[o,a]of r)if(a<1)throw new $(`conv2d params: ${o} must be a positive integer (${a})`);if(Xr("conv2d params","h",e.heightIn,e.paddingH),Xr("conv2d params","w",e.widthIn,e.paddingW),e.channelsIn%e.groups!==0||e.channelsOut%e.groups!==0)throw new $(`conv2d params: groups ${e.groups} does not divide Cin ${e.channelsIn} / Cout ${e.channelsOut}`);return xr("conv2d params",{input:e.batch*e.channelsIn*e.heightIn*e.widthIn,output:e.batch*e.channelsOut*e.heightOut*e.widthOut,weight:e.channelsOut*(e.channelsIn/e.groups)*e.kernelH*e.kernelW}),n},hR=e=>{let t=gR(e),n=e.batch*e.channelsOut*e.heightOut*e.widthOut;E("conv2d params",{n});let r=new Uint32Array(20);return r[0]=n,t.forEach((o,a)=>{r[a+1]=o}),r},yR=e=>{if(gR(e),e.groups!==1)throw new $(`conv2d igemm params: groups must be 1 (${e.groups})`);let t=e.heightOut*e.widthOut,n=e.channelsIn*e.kernelH*e.kernelW;E("conv2d igemm params",{n:t,k:n});let r=new Uint32Array(16);return r[0]=e.channelsOut,r[1]=t,r[2]=n,[e.channelsIn,e.heightIn,e.widthIn,e.widthOut,e.kernelH,e.kernelW,e.strideH,e.strideW,e.paddingH,e.paddingW,e.dilationH,e.dilationW].forEach((o,a)=>{r[a+3]=o}),r};var Mc=256,Zy=5,bR=e=>{if(e==="i2")throw new $("convolution: i2 weight storage is not supported (the only i2 execution paths are linear / embedding)");if(e==="i4")throw new $("conv_transpose1d: i4 weight storage is not supported \u2014 the only i4 execution paths are linear / embedding / the implicit GEMM of conv1d(groups==1)")},wR=e=>(bR(e),`conv_transpose1d:v2:f32:gather:wg${Mc}${Ve(e)}`),kR=e=>(bR(e),`// karume conv_transpose1d (x[B,Cin,L] * W[Cin,Cout,K] + b[Cout], f32${St(e)}, gather form)
struct Dims {
  n: u32,
  batch: u32,
  channels_in: u32,
  channels_out: u32,
  length_in: u32,
  length_out: u32,
  kernel: u32,
  stride: u32,
  padding: u32,
}
@group(0) @binding(0) var<uniform> dims: Dims;
@group(0) @binding(1) var<storage, read> x: array<f32>;
@group(0) @binding(2) var<storage, read> w: array<${cn(e)}>;
@group(0) @binding(3) var<storage, read> bias: array<f32>;
@group(0) @binding(4) var<storage, read_write> out: array<f32>;
${ln("w",e,Zy)}
@compute @workgroup_size(${Mc})
fn main(
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let step = nwg.x * ${Mc}u;
  var i = gid.x;
  while (i < dims.n) {
    let plane = dims.channels_out * dims.length_out;
    let b = i / plane;
    let rest = i % plane;
    let oc = rest / dims.length_out;
    let ox = rest % dims.length_out;
    // ox = ix*stride - padding + k  =>  ix*stride = ox + padding - k
    // the valid taps are only k \u2261 shifted (mod stride) \u2014 decompose into quotient and remainder
    // once per output element
    let shifted = ox + dims.padding;
    let q = shifted / dims.stride;
    let r = shifted % dims.stride;
    // the valid taps are k = r + j*stride / ix = q - j. The range of j closes with three
    // inequalities:
    // ix <= L-1 \u2192 j >= q+1-L / ix >= 0 \u2192 j <= q / k <= K-1 \u2192 j <= (K-1-r)/stride
    let j_start = max(0, i32(q) + 1 - i32(dims.length_in));
    // r > K-1 (reachable only when stride > K) has zero valid taps. Avoids the u32 borrow of K-1-r
    // and turns it into an empty loop with j_end = -1 < j_start (j_start >= 0)
    var j_end = -1;
    if (r < dims.kernel) {
      j_end = min(i32((dims.kernel - 1u - r) / dims.stride), i32(q));
    }${Lt(e,"oc","    ")}
    var acc = bias[oc];
    for (var ic = 0u; ic < dims.channels_in; ic = ic + 1u) {
      let x_base = (b * dims.channels_in + ic) * dims.length_in;
      // the weight is [Cin, Cout, K] \u2014 the transpose of conv1d (the first axis is the input
      // channel)
      let w_base = (ic * dims.channels_out + oc) * dims.kernel;
      // MUST: ascending j = ascending k. The tap set and the ascending (ic, k) reduction order are
      // identical to the version that scans every k: the same f32 multiply-adds apply to the same
      // operands in the same order = bit-identical (reordering changes the rounding)
      for (var j = j_start; j <= j_end; j = j + 1) {
        let ix = q - u32(j);
        let k = r + u32(j) * dims.stride;
        acc = acc + x[x_base + ix] * ${pt("w",e,"w_base + k",at)};
      }
    }
    out[i] = acc;
    i = i + step;
  }
}
`),$R=e=>{let t={batch:e.batch,channels_in:e.channelsIn,channels_out:e.channelsOut,length_in:e.lengthIn,length_out:e.lengthOut,kernel:e.kernel,stride:e.stride,padding:e.padding};E("conv_transpose1d params",t);let n=Object.values(t);if(e.stride<1||e.kernel<1)throw new $(`conv_transpose1d params: stride / kernel must be positive integers (${e.stride}, ${e.kernel})`);let r=[["batch",e.batch],["channels_in",e.channelsIn],["channels_out",e.channelsOut],["length_in",e.lengthIn],["length_out",e.lengthOut]];for(let[s,i]of r)if(i<1)throw new $(`conv_transpose1d params: ${s} must be a positive integer (${i})`);Lh("conv_transpose1d params",{kernel:e.kernel,length_in:e.lengthIn,"length_out + padding":e.lengthOut+e.padding}),xr("conv_transpose1d params",{input:e.batch*e.channelsIn*e.lengthIn,output:e.batch*e.channelsOut*e.lengthOut,weight:e.channelsIn*e.channelsOut*e.kernel});let o=e.batch*e.channelsOut*e.lengthOut;E("conv_transpose1d params",{n:o});let a=new Uint32Array(12);return a[0]=o,n.forEach((s,i)=>{a[i+1]=s}),a};var Lc=256,qG=2143289344,Jy=`deform_conv2d:v2:nchw:f32:dcnv2:wg${Lc}`,vR=`// karume deform_conv2d (DCNv2: x[B,Cin,H,W] * W[Cout,Cin,Kh,Kw] + b[Cout], f32, direct convolution)
struct Dims {
  n: u32,
  batch: u32,
  channels_in: u32,
  channels_out: u32,
  height_in: u32,
  width_in: u32,
  height_out: u32,
  width_out: u32,
  kernel_h: u32,
  kernel_w: u32,
  padding_h: u32,
  padding_w: u32,
  oob: u32,
}
@group(0) @binding(0) var<uniform> dims: Dims;
@group(0) @binding(1) var<storage, read> x: array<f32>;
@group(0) @binding(2) var<storage, read> w: array<f32>;
@group(0) @binding(3) var<storage, read> offsets: array<f32>;
@group(0) @binding(4) var<storage, read> modulator: array<f32>;
@group(0) @binding(5) var<storage, read> bias: array<f32>;
@group(0) @binding(6) var<storage, read_write> out: array<f32>;

// NaN test on the bit pattern (ADR 0020) \u2014 exponent all ones and mantissa non-zero. Expressed with
// comparisons, the test disappears entirely under the driver's constant folding.
${Ie}

// bilinear sample of the input plane \`plane\`. Out of range is zero padding (per corner); NaN
// propagates.
fn deform_sample(plane: u32, sy: f32, sx: f32) -> f32 {
  if (is_nan_bits(sy) || is_nan_bits(sx)) {
    return bitcast<f32>(dims.oob);
  }
  // range test in the positive form. Past it, floor(sy) is in [-1, H-1], so the i32 conversion is
  // always defined.
  let inside = sy > -1.0 && sy < f32(dims.height_in)
    && sx > -1.0 && sx < f32(dims.width_in);
  if (!inside) {
    return 0.0;
  }
  let base_y = floor(sy);
  let base_x = floor(sx);
  let y0 = i32(base_y);
  let x0 = i32(base_x);
  let ly1 = sy - base_y;
  let lx1 = sx - base_x;
  let ly0 = 1.0 - ly1;
  let lx0 = 1.0 - lx1;
  let last_y = i32(dims.height_in) - 1;
  let last_x = i32(dims.width_in) - 1;
  var v00 = 0.0;
  var v01 = 0.0;
  var v10 = 0.0;
  var v11 = 0.0;
  if (y0 >= 0) {
    let row = plane + u32(y0) * dims.width_in;
    if (x0 >= 0) {
      v00 = x[row + u32(x0)];
    }
    if (x0 + 1 <= last_x) {
      v01 = x[row + u32(x0 + 1)];
    }
  }
  if (y0 + 1 <= last_y) {
    let row = plane + u32(y0 + 1) * dims.width_in;
    if (x0 >= 0) {
      v10 = x[row + u32(x0)];
    }
    if (x0 + 1 <= last_x) {
      v11 = x[row + u32(x0 + 1)];
    }
  }
  // weights and addition order follow torchvision verbatim (w1*v1 + w2*v2 + w3*v3 + w4*v4).
  return ly0 * lx0 * v00 + ly0 * lx1 * v01 + ly1 * lx0 * v10 + ly1 * lx1 * v11;
}

@compute @workgroup_size(${Lc})
fn main(
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let step = nwg.x * ${Lc}u;
  let taps = dims.kernel_h * dims.kernel_w;
  let plane_out = dims.height_out * dims.width_out;
  let plane_in = dims.height_in * dims.width_in;
  var i = gid.x;
  while (i < dims.n) {
    let chunk = dims.channels_out * plane_out;
    let b = i / chunk;
    let rest = i % chunk;
    let oc = rest / plane_out;
    let pixel = rest % plane_out;
    let oy = pixel / dims.width_out;
    let ox = pixel % dims.width_out;
    // the reference position on the input side is signed (it goes negative by the padding).
    // stride / dilation are fixed at 1.
    let origin_y = i32(oy) - i32(dims.padding_h);
    let origin_x = i32(ox) - i32(dims.padding_w);
    // offset / mask are indexed by B and the output pixel (offset_groups == 1, so there is no
    // group axis).
    let offset_base = b * 2u * taps * plane_out + pixel;
    let mask_base = b * taps * plane_out + pixel;
    var acc = bias[oc];
    for (var ic = 0u; ic < dims.channels_in; ic = ic + 1u) {
      let x_base = (b * dims.channels_in + ic) * plane_in;
      let w_base = (oc * dims.channels_in + ic) * taps;
      for (var kh = 0u; kh < dims.kernel_h; kh = kh + 1u) {
        for (var kw = 0u; kw < dims.kernel_w; kw = kw + 1u) {
          let tap = kh * dims.kernel_w + kw;
          // even channel = y / odd channel = x
          let sy = f32(origin_y + i32(kh)) + offsets[offset_base + 2u * tap * plane_out];
          let sx = f32(origin_x + i32(kw)) + offsets[offset_base + (2u * tap + 1u) * plane_out];
          let m = modulator[mask_base + tap * plane_out];
          acc = acc + (m * deform_sample(x_base, sy, sx)) * w[w_base + tap];
        }
      }
    }
    out[i] = acc;
    i = i + step;
  }
}
`,SR=e=>{let t={batch:e.batch,channels_in:e.channelsIn,channels_out:e.channelsOut,height_in:e.heightIn,width_in:e.widthIn,height_out:e.heightOut,width_out:e.widthOut,kernel_h:e.kernelH,kernel_w:e.kernelW,padding_h:e.paddingH,padding_w:e.paddingW};E("deform_conv2d params",t);let n=Object.values(t),r=[["batch",e.batch],["channels_in",e.channelsIn],["channels_out",e.channelsOut],["height_in",e.heightIn],["width_in",e.widthIn],["height_out",e.heightOut],["width_out",e.widthOut],["kernel_h",e.kernelH],["kernel_w",e.kernelW]];for(let[d,c]of r)if(c<1)throw new $(`deform_conv2d params: ${d} must be a positive integer (${c})`);let o=e.batch*e.channelsOut*e.heightOut*e.widthOut;E("deform_conv2d params",{n:o});let a=e.kernelH*e.kernelW,s=e.heightOut*e.widthOut;xr("deform_conv2d params",{input:e.batch*e.channelsIn*e.heightIn*e.widthIn,output:o,weight:e.channelsOut*e.channelsIn*a}),E("deform_conv2d params",{"offset element count":e.batch*2*a*s});let i=new Uint32Array(16);return i[0]=o,n.forEach((d,c)=>{i[c+1]=d}),i[n.length+1]=qG,i};var xR=256,_R=e=>{if(e==="forward"||e==="reverse")return e;throw new $(`gru_scan codegen: invalid scan direction (${e})`)},AR=e=>`gru_scan:v2:f32:${_R(e)}:wg${xR}:h${256}`,RR=e=>{let t=_R(e);return`// karume gru_scan (${t}, f32, 1 workgroup = 1 batch element / 1 lane = 1 hidden unit)
struct Dims {
  time: u32,
  batch: u32,
  hidden: u32,
}
@group(0) @binding(0) var<uniform> dims: Dims;
@group(0) @binding(1) var<storage, read> gi: array<f32>;
@group(0) @binding(2) var<storage, read> h0: array<f32>;
@group(0) @binding(3) var<storage, read> w_hh: array<f32>;
@group(0) @binding(4) var<storage, read> b_hh: array<f32>;
@group(0) @binding(5) var<storage, read_write> out: array<f32>;

var<workgroup> h_shared: array<f32, ${256}>;
// relay for the rounding barriers (holds the f32 bit pattern as is). Each lane touches only its
// own slot.
var<workgroup> stage: array<u32, ${256}>;

${ls}

${Ie}

${Yl}

@compute @workgroup_size(${xR})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_id) lid3: vec3<u32>,
  @builtin(num_workgroups) nwg: vec3<u32>,
) {
  let lid = lid3.x;
  let hidden = dims.hidden;
  let gates = hidden * 3u;
  let lane_used = lid < hidden;
  // W_hh is [3H, H], row-major. The gates are laid out H rows each, in the order r / z / n.
  let row_r = lid * hidden;
  let row_z = (hidden + lid) * hidden;
  let row_n = (hidden * 2u + lid) * hidden;
  var item = wid.x;
  while (item < dims.batch) {
    if (lane_used) {
      h_shared[lid] = h0[item * hidden + lid];
    }
    workgroupBarrier();
    var step = 0u;
    while (step < dims.time) {
      let t = ${t==="reverse"?"dims.time - 1u - step":"step"};
      let gi_base = (t * dims.batch + item) * gates;
      var h_prev = 0.0;
      var gate_z = 0.0;
      if (lane_used) {
        h_prev = h_shared[lid];
        var acc_r = 0.0;
        var acc_z = 0.0;
        var acc_n = 0.0;
        for (var k = 0u; k < hidden; k = k + 1u) {
          let hk = h_shared[k];
          acc_r = acc_r + w_hh[row_r + k] * hk;
          acc_z = acc_z + w_hh[row_z + k] * hk;
          acc_n = acc_n + w_hh[row_n + k] * hk;
        }
        // bias last (the same as the GEMM epilogue). The gate sums take the hidden side as the
        // first operand.
        let gate_r = sigmoid_stable((acc_r + b_hh[lid]) + gi[gi_base + lid]);
        gate_z = sigmoid_stable((acc_z + b_hh[hidden + lid]) + gi[gi_base + hidden + lid]);
        let gh_n = acc_n + b_hh[hidden * 2u + lid];
        // rounding barrier \u2460: the decomposed path's mul is a separate dispatch, so no fma
        // contraction here
        stage[lid] = bitcast<u32>(gh_n * gate_r);
      }
      workgroupBarrier();
      var cand = 0.0;
      if (lane_used) {
        // n = tanh(i_n + h_n\xB7r) \u2014 the input side is the first operand
        cand = tanh_stable(gi[gi_base + hidden * 2u + lid] + bitcast<f32>(stage[lid]));
        // rounding barrier \u2461: between the mul and the add of h' = (h \u2212 n)\xB7z + n
        stage[lid] = bitcast<u32>((h_prev - cand) * gate_z);
      }
      workgroupBarrier();
      if (lane_used) {
        let h_next = bitcast<f32>(stage[lid]) + cand;
        h_shared[lid] = h_next;
        out[(t * dims.batch + item) * hidden + lid] = h_next;
      }
      // make this write complete before the next step's reduction reads h_shared
      workgroupBarrier();
      step = step + 1u;
    }
    item = item + nwg.x;
  }
}
`},PR=e=>{let{time:t,batch:n,hidden:r}=e;if(E("gru_scan params",{time:t,batch:n}),!Number.isSafeInteger(r)||r<1)throw new $(`gru_scan params: hidden must be a positive integer (${r})`);if(r>256)throw new $(`gru_scan params: hidden ${r} exceeds the limit ${256} (1 lane = 1 hidden unit)`);return new Uint32Array([t,n,r,0])};var oi=8,ai=32,si=8,Fc=128/4,af=Fc/oi,ER=si*Fc,OR=(si+1)*Fc,KG=si*ai/4,VG=ER+OR+KG,HG=2*si,BR=ai*oi;var eb=`gated_delta_scan:v1:f32:s${oi}:c${ai}:tb${si}:d${128}`,jt=e=>Array.from({length:e},(t,n)=>n),Dc=e=>{if(e.length===1)return e[0];let t=e.length/2;return`(${Dc(e.slice(0,t))} + ${Dc(e.slice(t))})`},sf=e=>`p + ${oi*e}u`,YG=(e,t,n)=>{let r=oi,o=ai,a=BR,s=Fc,i=[],d=c=>{i.push(n+c)};return d(`let t = t0 + ${e};`),jt(r).forEach(c=>d(`let pv${c} = part[${t} * ${a}u + ${c*o}u + jl];`)),d(`let a_all = ${Dc(jt(r).map(c=>`pv${c}.x`))};`),d(`let c_prev = ${Dc(jt(r).map(c=>`pv${c}.y`))};`),d("if (p == 0u && t > 0u) {"),d(`  o[((b * T + t - 1u) * dims.hv + h) * ${128}u + j] = c_prev;`),d("}"),d(`let alpha = al[${e}];`),d(`let bet = be[${e}];`),d(`let delta = (vs[${e} * ${o}u + jl] - alpha * a_all) * bet;`),d("var c_acc = vec4<f32>(0.0);"),d("a_acc = vec4<f32>(0.0);"),jt(af).forEach(c=>{d(`let kn${c} = ks[(${e} + 1u) * ${s}u + ${sf(c)}];`),d(`let qv${c} = qs[${e} * ${s}u + ${sf(c)}];`),d(`st${c} = st${c} * alpha + kc${c} * delta;`),d(`c_acc = c_acc + st${c} * qv${c};`),d(`a_acc = a_acc + st${c} * kn${c};`),d(`kc${c} = kn${c};`)}),d(`part[(1u - ${t}) * ${a}u + lid] = vec2<f32>(hsum(a_acc), hsum(c_acc));`),d("workgroupBarrier();"),i.join(`
`)},CR=()=>{let e=oi,t=ai,n=si,r=128,o=Fc,a=BR,s=ER,i=OR,d=VG,c=HG,l=Math.ceil(d/a),u=Math.ceil(c/a),p=jt(af).map(v=>`  var st${v} = vec4<f32>(0.0);`).join(`
`),f=jt(af).map(v=>`  var kc${v} = ks[${sf(v)}];`).join(`
`),m=jt(af).map(v=>`  a_acc = a_acc + st${v} * ks[${sf(v)}];`).join(`
`),g=jt(n).map(v=>`    if (t0 + ${v}u < T) {
${YG(`${v}u`,`${v&1}u`,"      ")}
    }`).join(`
`),y=[...jt(l).map(v=>`  var pf${v} = vec4<f32>(0.0);`),...jt(u).map(v=>`  var pfs${v} = 0.0;`)].join(`
`),h=(v,S)=>[...jt(l).map(_=>`${S}pf${_} = stage_load(lid + ${a*_}u, ${v}, b, h, kh, cb);`),...jt(u).map(_=>`${S}pfs${_} = stage_load_s(lid + ${a*_}u, ${v}, b, h);`)].join(`
`),b=v=>[...jt(l).map(S=>`${v}stage_store(lid + ${a*S}u, pf${S});`),...jt(u).map(S=>`${v}stage_store_s(lid + ${a*S}u, pfs${S});`)].join(`
`),x=`  if (T > 0u) {
    let par = T & 1u;
    let c_last = ${Dc(jt(e).map(v=>`part[par * ${a}u + ${v*t}u + jl].y`))};
    if (p == 0u) {
      o[((b * T + T - 1u) * dims.hv + h) * ${r}u + j] = c_last;
    }
  }`;return`// karume gated_delta_scan (f32, key split ${e}, ${t} columns per workgroup, token block ${n}, head dim ${r}; ADR 0135 decision 3)
struct Dims {
  time: u32,
  batch: u32,
  hk: u32,
  hv: u32,
}
@group(0) @binding(0) var<uniform> dims: Dims;
@group(0) @binding(1) var<storage, read> q: array<vec4<f32>>;
@group(0) @binding(2) var<storage, read> k: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read> v: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read> g: array<f32>;
@group(0) @binding(5) var<storage, read> beta: array<f32>;
@group(0) @binding(6) var<storage, read_write> o: array<f32>;

const SCALE: f32 = ${r**-.5};
var<workgroup> qs: array<vec4<f32>, ${s}>;
var<workgroup> ks: array<vec4<f32>, ${i}>;
var<workgroup> vs: array<f32, ${n*t}>;
var<workgroup> al: array<f32, ${n}>;
var<workgroup> be: array<f32, ${n}>;
var<workgroup> part: array<vec2<f32>, ${2*a}>;

fn hsum(x: vec4<f32>) -> f32 {
  return (x.x + x.y) + (x.z + x.w);
}
${g2}

// Staging item e of the block starting at token t0 (vec4 items: q [tb][32], k [tb+1][32], v [tb][cols/4]).
fn stage_load(e: u32, t0: u32, b: u32, h: u32, kh: u32, cb: u32) -> vec4<f32> {
  let T = dims.time;
  if (e < ${s}u) {
    let t = t0 + e / ${o}u;
    if (t >= T) { return vec4<f32>(0.0); }
    return q[((b * T + t) * dims.hk + kh) * ${o}u + e % ${o}u] * SCALE;
  }
  if (e < ${s+i}u) {
    let f = e - ${s}u;
    let t = t0 + f / ${o}u;
    if (t >= T) { return vec4<f32>(0.0); }
    return k[((b * T + t) * dims.hk + kh) * ${o}u + f % ${o}u];
  }
  if (e < ${d}u) {
    let f = e - ${s+i}u;
    let t = t0 + f / ${t/4}u;
    if (t >= T) { return vec4<f32>(0.0); }
    return v[((b * T + t) * dims.hv + h) * ${o}u + cb * ${t/4}u + f % ${t/4}u];
  }
  return vec4<f32>(0.0);
}

fn stage_store(e: u32, x: vec4<f32>) {
  if (e < ${s}u) {
    qs[e] = x;
  } else if (e < ${s+i}u) {
    ks[e - ${s}u] = x;
  } else if (e < ${d}u) {
    let f = e - ${s+i}u;
    let base = (f / ${t/4}u) * ${t}u + (f % ${t/4}u) * 4u;
    vs[base] = x.x;
    vs[base + 1u] = x.y;
    vs[base + 2u] = x.z;
    vs[base + 3u] = x.w;
  }
}

// Scalar items: e < tb -> alpha = exp(g) of token t0 + e; tb <= e < 2 tb -> beta.
fn stage_load_s(e: u32, t0: u32, b: u32, h: u32) -> f32 {
  let T = dims.time;
  if (e < ${n}u) {
    let t = t0 + e;
    if (t >= T) { return 1.0; }
    return exp_accurate(g[(b * T + t) * dims.hv + h]);
  }
  if (e < ${c}u) {
    let t = t0 + e - ${n}u;
    if (t >= T) { return 0.0; }
    return beta[(b * T + t) * dims.hv + h];
  }
  return 0.0;
}

fn stage_store_s(e: u32, x: f32) {
  if (e < ${n}u) {
    al[e] = x;
  } else if (e < ${c}u) {
    be[e - ${n}u] = x;
  }
}

@compute @workgroup_size(${a})
fn main(
  @builtin(workgroup_id) wid: vec3<u32>,
  @builtin(local_invocation_index) lid: u32,
) {
  let T = dims.time;
  let ncb = ${r/t}u;
  let cb = wid.x % ncb;
  let bh = wid.x / ncb;
  let h = bh % dims.hv;
  let b = bh / dims.hv;
  let kh = h / (dims.hv / dims.hk);
  let jl = lid % ${t}u;
  let p = lid / ${t}u;
  let j = cb * ${t}u + jl;
${p}
${y}
  // block 0, synchronously
${h("0u","  ")}
${b("  ")}
  workgroupBarrier();
${f}
  var a_acc = vec4<f32>(0.0);
${m}
  part[lid] = vec2<f32>(hsum(a_acc), 0.0);
  workgroupBarrier();
  var t0 = 0u;
  loop {
    if (t0 >= T) { break; }
    let t1 = t0 + ${n}u;
    let more = t1 < T;
    if (more) {
${h("t1","      ")}
    }
${g}
    if (more) {
      // the last token's barrier ordered every staging read of this block
${b("      ")}
      workgroupBarrier();
    }
    t0 = t1;
  }
${x}
}
`},TR=e=>{let{time:t,batch:n,keyHeads:r,valueHeads:o,keyDim:a,valueDim:s}=e;if(E("gated_delta_scan params",{time:t,batch:n,keyHeads:r,valueHeads:o}),t<1||n<1)throw new $(`gated_delta_scan params: T ${t} and B ${n} must be positive`);if(a!==128||s!==128)throw new $(`gated_delta_scan params: head dims dk ${a} / dv ${s} are outside the GPU's implemented subset (dk = dv = ${128} only)`);if(r<1||o<r||o%r!==0)throw new $(`gated_delta_scan params: Hv ${o} is not a positive multiple of Hk ${r}`);return new Uint32Array([t,n,r,o])},IR=(e,t,n)=>D(e*t*128,ai,n,"gated_delta_scan");var NR=async(e,t,n,r,o)=>{let[a,s]=t.inputShapes,i=t.outputs[0].shape,{padding:d}=Rd(t.node.attrs,`nodes (${t.node.op})`),{pipeline:c,layout:l,roles:u}=await e.state.cache.get(Jy,vR),p=e.writeParams(SR({batch:i[0],channelsIn:a[1],channelsOut:i[1],heightIn:a[2],widthIn:a[3],heightOut:i[2],widthOut:i[3],kernelH:s[2],kernelW:s[3],paddingH:d[0],paddingW:d[1]}),q),f=X(L(i),Lc,e.state.gpu.limits.maxComputeWorkgroupsPerDimension);o.dispatch({key:Jy,pipeline:c,layout:l,roles:u,params:p,bindings:[...n.map((m,g)=>({binding:g+1,source:m})),{binding:6,source:r[0]}],workgroups:[f,1,1]})},GR=async(e,t,n,r,o)=>{let a=t.node.op==="gru_scan_reverse"?"reverse":"forward",s=AR(a),{pipeline:i,layout:d,roles:c}=await e.state.cache.get(s,RR(a)),[l,u,p]=t.outputs[0].shape,f=e.writeParams(PR({time:l,batch:u,hidden:p}),q);o.dispatch({key:s,pipeline:i,layout:d,roles:c,params:f,bindings:[...n.map((m,g)=>({binding:g+1,source:m})),{binding:5,source:r[0]}],workgroups:[X(u,1,e.state.gpu.limits.maxComputeWorkgroupsPerDimension),1,1]})},MR=async(e,t,n,r,o)=>{let[a,s,i,d]=t.inputShapes[0],[,,c,l]=t.inputShapes[2],u=e.writeParams(TR({time:s,batch:a,keyHeads:i,valueHeads:c,keyDim:d,valueDim:l}),q),{pipeline:p,layout:f,roles:m}=await e.state.cache.get(eb,CR());o.dispatch({key:eb,pipeline:p,layout:f,roles:m,params:u,bindings:[...n.map((g,y)=>({binding:y+1,source:g})),{binding:6,source:r[0]}],workgroups:[IR(a,c,e.state.gpu.limits.maxComputeWorkgroupsPerDimension),1,1]})},LR=async(e,t,n,r,o)=>{let[a,s]=t.inputShapes,i=t.outputs[0].shape,{stride:d,padding:c,dilation:l,groups:u}=Ta(t.node.attrs,`nodes (${t.node.op})`),p={batch:i[0],channelsIn:a[1],channelsOut:i[1],lengthIn:a[2],lengthOut:i[2],kernel:s[2],stride:d,padding:c,dilation:l,groups:u},f=e.weightStorage(t);if(u===1){await QG(e,t,n,r,o,p,f);return}let m=tR(f),{pipeline:g,layout:y,roles:h}=await e.state.cache.get(m,aR(f)),b=e.writeParams(iR(p),q),k=X(L(i),Nc,e.state.gpu.limits.maxComputeWorkgroupsPerDimension);o.dispatch({key:m,pipeline:g,layout:y,roles:h,params:b,bindings:[...n.map((x,v)=>({binding:v+1,source:x})),{binding:4,source:r[0]},...e.weightScaleBindings(t,nf)],workgroups:[k,1,1]})},QG=async(e,t,n,r,o,a,s)=>{let i=a.channelsOut,d=a.channelsIn*a.kernel,c=nR(d,a.lengthOut,a.stride),l=of(i),u=Ht(l),p=s==="i4"?e.weightGroupSize(t):void 0,f=rR(s,c,l,p),{pipeline:m,layout:g,roles:y}=await e.state.cache.get(f,oR(s,c,l,p)),h=e.writeParams(dR(a),q),b=e.state.gpu.limits.maxComputeWorkgroupsPerDimension,k=`conv1d [${t.inputShapes[0].join(",")}] * [${t.inputShapes[1].join(",")}]`;o.dispatch({key:f,pipeline:m,layout:g,roles:y,params:h,bindings:[...n.map((x,v)=>({binding:v+1,source:x})),{binding:4,source:r[0]},...e.weightScaleBindings(t,nf)],workgroups:[D(a.lengthOut,Q(u),b,k),D(i,Y(u),b,k),D(a.batch,1,b,k)]})},DR=async(e,t,n,r,o)=>{let[a,s]=t.inputShapes,i=t.outputs[0].shape,{stride:d,padding:c,dilation:l,groups:u}=Ad(t.node.attrs,`nodes (${t.node.op})`),p={batch:i[0],channelsIn:a[1],channelsOut:i[1],heightIn:a[2],widthIn:a[3],heightOut:i[2],widthOut:i[3],kernelH:s[2],kernelW:s[3],strideH:d[0],strideW:d[1],paddingH:c[0],paddingW:c[1],dilationH:l[0],dilationW:l[1],groups:u},f=e.weightStorage(t);if(u===1){await XG(e,t,n,r,o,p,f);return}let m=lR(f),{pipeline:g,layout:y,roles:h}=await e.state.cache.get(m,mR(f)),b=e.writeParams(hR(p),q),k=X(L(i),Gc,e.state.gpu.limits.maxComputeWorkgroupsPerDimension);o.dispatch({key:m,pipeline:g,layout:y,roles:h,params:b,bindings:[...n.map((x,v)=>({binding:v+1,source:x})),{binding:4,source:r[0]},...e.weightScaleBindings(t,rf)],workgroups:[k,1,1]})},XG=async(e,t,n,r,o,a,s)=>{let i=a.channelsOut,d=a.heightOut*a.widthOut,c=a.channelsIn*a.kernelH*a.kernelW,l=uR(c,a.widthOut,a.strideW),u=of(i),p=Mv(e.state.geometryProfile,u),f=pR(s,l,u,p),{pipeline:m,layout:g,roles:y}=await e.state.cache.get(f,fR(s,l,u,p)),h=e.writeParams(yR(a),q),b=e.state.gpu.limits.maxComputeWorkgroupsPerDimension,k=`conv2d [${t.inputShapes[0].join(",")}] * [${t.inputShapes[1].join(",")}]`;o.dispatch({key:f,pipeline:m,layout:g,roles:y,params:h,bindings:[...n.map((x,v)=>({binding:v+1,source:x})),{binding:4,source:r[0]},...e.weightScaleBindings(t,rf)],workgroups:[D(d,Q(p),b,k),D(i,Y(p),b,k),D(a.batch,1,b,k)]})},FR=async(e,t,n,r,o)=>{let[a,s]=t.inputShapes,i=t.outputs[0].shape,{stride:d,padding:c,dilation:l,groups:u}=Do(t.node.attrs,`nodes (${t.node.op})`),p={channelsIn:a[0],channelsOut:i[0],timeIn:a[1],heightIn:a[2],widthIn:a[3],timeOut:i[1],heightOut:i[2],widthOut:i[3],kernelT:s[2],kernelH:s[3],kernelW:s[4],strideT:d[0],strideH:d[1],strideW:d[2],paddingT:c[0],paddingH:c[1],paddingW:c[2],dilationT:l[0],dilationH:l[1],dilationW:l[2],groups:u},f=e.weightStorage(t);if(e.weightLayout(t)==="conv3d-tap-major"){if(e.state.convCompute!=="a8"||!d0(p,f))throw new w(`conv3d [${a.join(",")}] * [${s.join(",")}]: the weight was reordered for the w8a8 kernel but the node is not eligible (convCompute ${e.state.convCompute})`);await ZG(e,t,n,r,o,p);return}let m=p.channelsIn*p.kernelT*p.kernelH*p.kernelW,g=r0(m,p.widthOut,p.strideW),y=of(p.channelsOut),h=o0(f,g,y),b=Xu(p),{pipeline:k,layout:x,roles:v}=await e.state.cache.get(h,a0(f,g,y)),S=e.writeParams(b,q),_=`conv3d [${t.inputShapes[0].join(",")}] * [${t.inputShapes[1].join(",")}]`,A=s0(p,y,e.state.gpu.limits.maxComputeWorkgroupsPerDimension,_);o.dispatch({key:h,pipeline:k,layout:x,roles:v,params:S,bindings:[...n.map((P,C)=>({binding:C+1,source:P})),{binding:4,source:r[0]},...e.weightScaleBindings(t,Dh)],workgroups:A})},ZG=async(e,t,n,r,o,a)=>{let s=`conv3d i8a8 [${t.inputShapes[0].join(",")}] * [${t.inputShapes[1].join(",")}]`,i=e.state.gpu.limits.maxComputeWorkgroupsPerDimension,d=a.timeIn*a.heightIn*a.widthIn,c=a.channelsIn,l=u0(a),u=o.allocTemp(Math.max(4,d*(c/4)*4)),p=o.allocTemp(Math.max(4,d*4)),f=i0,m=e0(f),g=await e.state.cache.get(m,t0(f));o.dispatch({key:m,pipeline:g.pipeline,layout:g.layout,roles:g.roles,params:e.writeParams(zo(d,c),q),bindings:[{binding:1,source:n[0]},{binding:2,source:u},{binding:3,source:p}],workgroups:[n0(d,f,i),1,1]});let y=e.state.geometryProfile.i8a8.conv3d,h=e.state.linearI8a8Dot==="dp4a",{key:b,wgsl:k}=l0(a,h,y),{pipeline:x,layout:v,roles:S}=await e.state.cache.get(b,k);o.dispatch({key:b,pipeline:x,layout:v,roles:S,params:e.writeParams(l,q),bindings:[{binding:1,source:u},{binding:2,source:n[1]},{binding:3,source:n[2]},{binding:4,source:r[0]},...e.weightScaleBindings(t,Dh),{binding:Wh,source:p}],workgroups:p0(a,y,i,s)}),o.releaseTemp(p),o.releaseTemp(u)},WR=async(e,t,n,r,o)=>{let[a,s]=t.inputShapes,i=t.outputs[0].shape,{stride:d,padding:c}=Pd(t.node.attrs,`nodes (${t.node.op})`),l=e.weightStorage(t),u=wR(l),{pipeline:p,layout:f,roles:m}=await e.state.cache.get(u,kR(l)),g=e.writeParams($R({batch:i[0],channelsIn:s[0],channelsOut:i[1],lengthIn:a[2],lengthOut:i[2],kernel:s[2],stride:d,padding:c}),q),y=X(L(i),Mc,e.state.gpu.limits.maxComputeWorkgroupsPerDimension);o.dispatch({key:u,pipeline:p,layout:f,roles:m,params:g,bindings:[...n.map((h,b)=>({binding:b+1,source:h})),{binding:4,source:r[0]},...e.weightScaleBindings(t,Zy)],workgroups:[y,1,1]})};var JG=(e,t,n)=>{if(!(Number.isSafeInteger(n)&&n>0))throw new w(`fusion rule '${e.rule}': dispatch ${t} ('${e.dispatches[t].key}') declares the grid-stride workgroup size ${n}, which must be a positive integer`)},eM=(e,t,n,r)=>{if(!(n.length===3&&n.every(o=>Number.isSafeInteger(o)&&o>=1&&o<=r)))throw new w(`fusion rule '${e.rule}': dispatch ${t} ('${e.dispatches[t].key}') resolves to the workgroup counts [${n.join(", ")}], which must be three positive integers within the device limit ${r}`)},df=class{#e;#t;#n=[];#r=0;constructor(t){this.#e=t,this.#t={state:t,writeParams:(n,r)=>this.#m(n,r),weightStorage:n=>this.#p(n),expertLinearStorage:n=>this.#g(n),expertTable:n=>this.#u(n),weightLayout:n=>this.#c(n),weightScaleBindings:(n,r)=>this.#f(n,r),weightGroupSize:n=>this.#h(n)}}resetParamsStats(){this.#n=[],this.#r=0}get paramsStats(){return{allocCount:this.#n.length,reuseCount:this.#r}}get addedParams(){return[...this.#n]}forgetParams(t){for(let{key:n,buffer:r}of t)this.#e.paramsCache.get(n)===r&&this.#e.paramsCache.delete(n)}async buildRecipes(t,n,r=!1){let o=new Set(this.#e.graph.inputs.map(c=>c.name)),a={shapes:n??new Map,chunkRows:new Set,fullCapacities:new Map,bidirectional:r},s=[],i=t.map(c=>this.#s(c,o,a)),d=await Promise.allSettled(i);for(let c of d){if(c.status==="rejected")throw c.reason;s.push(c.value)}return{recipes:s,generation:{chunkRows:a.chunkRows,fullCapacities:a.fullCapacities}}}#a(t,n){let r=this.#e.weightBuffers.get(t);if(r!==void 0)return{kind:"resident",buffer:r};if(!n.has(t))throw new w(`no buffer for value '${t}'`);return{kind:"value",name:t}}async#s(t,n,r){let a=(t.kind==="node"?t.plan.node.ins:t.binds).map(l=>this.#a(l,n)),s=Rp(t,this.#e,a[0]),i=s.map(l=>({kind:"value",name:l.name}));for(let l of s)n.add(l.name);let d=new Lp;t.kind==="node"?await this.#o(t.plan,t.aliasesInput,a,i,d,r,t.packedActivations,t.prologue,t.tokenMajor):await this.#i(t,a,i,d);let c={outputs:s,temps:d.temps,dispatches:d.dispatches,releases:mc(t),writesState:t.kind==="node"&&t.plan.contract.kind==="stateAppend"};return b_(c),c}async#i(t,n,r,o){let a=Ho(t.rule),s=this.#e.gpu.limits.maxComputeWorkgroupsPerDimension,i=[],d=c=>{if(c.kind==="output")return r[0];if(c.kind==="bind")return n[c.index];if(c.kind==="unresolved")throw new w(`fusion rule '${t.rule}': ${c.reason}`);if(c.kind==="weightScale"){let l=c.name===void 0?void 0:this.#e.residentWeights.get(c.name);if(l===void 0||l.storage==="f16"||l.storage==="bf16")throw new w(`fusion rule '${t.rule}': bind ${c.index} has no resident scale`);return{kind:"resident",buffer:l.scale}}return i[c.temp]};try{let c=Pp(t),l=[];for(let[u,p]of t.dispatches.entries()){let f=c.dispatches[u];for(let v of f.allocate)i[v]=o.allocTemp(c.temps[v].byteLength);let{pipeline:m,layout:g,roles:y}=await this.#e.cache.get(p.key,p.wgsl()),h=this.#m(p.params,p.paramsStorage===!0?nr:q),b=f.operands;a&&(Ep(t,u,b,y),l.push(y));let{workgroups:k}=p;a&&k.kind==="gridStride"&&JG(t,u,k.size);let x=k.kind==="tiled"?k.counts:[X(k.items,k.size,s),1,1];a&&eM(t,u,x,s),o.dispatch({key:p.key,pipeline:m,layout:g,roles:y,params:h,bindings:b.map((v,S)=>({binding:S+1,source:d(v)})),workgroups:x});for(let v of f.release)o.releaseTemp(i[v])}a&&Op(t,c,l)}catch(c){throw!a||c instanceof Er||c instanceof ur?c:Vs(t.rule,"resolving its step's dispatches",c)}}async#o(t,n,r,o,a,s,i,d,c){if(d!==void 0&&t.contract.kind!=="linear")throw new w(`${t.node.op}: carries a ${d.op} prologue (perf-ledger F-4), which only a linear executes`);if(c!==void 0&&(t.contract.kind!=="attention"||Object.keys(t.node.states).length>0))throw new w(`${t.node.op}: carries absorbed permutes (perf-ledger F-3 / F-8), which only a fused attention executes`);switch(t.contract.kind){case"unary":case"binary":await Qp(this.#t,t,{op:t.contract.name,dtype:t.inputDtypes[0]},r,o,a);break;case"cast":await Qp(this.#t,t,{op:In,dtype:t.inputDtypes[0],to:t.outputs[0].dtype},r,o,a);break;case"where":await Qp(this.#t,t,{op:mt,dtype:t.inputDtypes[1]},r,o,a);break;case"cumsum":await pA(this.#t,t,r,o,a);break;case"matmul":await qA(this.#t,t,r,o,a);break;case"bmm":await KA(this.#t,t,r,o,a);break;case"gather":await RA(this.#t,t,r,o,a);break;case"rowReduce":await dA(this.#t,t,t.contract.name,r,o,a);break;case"argmax":await cA(this.#t,t,r,o,a);break;case"topk":await uA(this.#t,t,r,o,a);break;case"permute":n||await Xp(this.#t,t,"permute",r,o,a);break;case"slice":case"symPrefixSlice":await Xp(this.#t,t,t.contract.kind,r,o,a);break;case"expand":n||await Xp(this.#t,t,t.contract.kind,r,o,a);break;case"cat":await SA(this.#t,t,r,o,a);break;case"pad":await xA(this.#t,t,r,o,a);break;case"flip":await _A(this.#t,t,r,o,a);break;case"linear":await VA(this.#t,t,r,o,a,i,d);break;case"layerNorm":await QA(this.#t,t,r,o,a);break;case"staticQuantize":await ZA(this.#t,t,r,o,a,i);break;case"rmsNorm":await JA(this.#t,t,r,o,a);break;case"softmax":await qy(this.#t,t,!1,r,o,a);break;case"safeSoftmax":await qy(this.#t,t,!0,r,o,a);break;case"attention":Object.keys(t.node.states).length===0?await Z_(this.#t,t,r,o,a,c):fn(t.node.attrs,`nodes (${t.node.op})`)?await e3(this.#t,t,r,o,a,s):await J_(this.#t,t,r,o,a,s);break;case"embedding":await HA(this.#t,t,r,o,a);break;case"maskedFill":await fA(this.#t,t,r,o,a);break;case"conv1d":await LR(this.#t,t,r,o,a);break;case"conv2d":await DR(this.#t,t,r,o,a);break;case"conv3d":await FR(this.#t,t,r,o,a);break;case"convTranspose1d":await WR(this.#t,t,r,o,a);break;case"deformConv2d":await NR(this.#t,t,r,o,a);break;case"upsampleBilinear2d":await AA(this.#t,t,r,o,a);break;case"groupNorm":await XA(this.#t,t,r,o,a);break;case"gruScan":await GR(this.#t,t,r,o,a);break;case"gatedDeltaScan":await MR(this.#t,t,r,o,a);break;case"expertLinear":await YA(this.#t,t,r,o,a);break;case"reshape":break;case"stateAppend":await t3(this.#t,t,r,a,s);break;default:{let l=t.contract;throw new w(`unhandled op kind: ${JSON.stringify(l)}`)}}}#d(t){return this.#e.residentWeights.get(this.#l(t))}#c(t){let n=this.#d(t);return n?.storage==="i8"?n.layout:void 0}#l(t){let n=it.get(t.node.op);if(n===void 0)throw new w(`op '${t.node.op}' has no weight slot definition`);return t.node.ins[n]}#p(t){let n=this.#d(t)?.storage??"f32";if(n==="i4f16")throw new w(`${t.node.op}: weight '${this.#l(t)}' has f16 steps (int4-sym-g-f16), read by expert_linear only`);return n}#g(t){let n=this.#d(t)?.storage??"f32";if(n==="f32"||n==="i4"||n==="i4f16")return n;throw new w(`${t.node.op}: weight '${this.#l(t)}' is resident as ${n}; expert_linear reads f32 / i4 / i4f16 only`)}#u(t){let n=this.#e.expertPool;if(n===void 0)return;let r=n.byIndex.get(t.node.ins[1]);if(r===void 0)throw new w(`${t.node.op}: index '${t.node.ins[1]}' has no slot table under the expert cache (broken bookkeeping)`);return{slots:r.slots,table:r.table}}#f(t,n){let r=this.#d(t);return r===void 0||r.storage==="f16"||r.storage==="bf16"?[]:[{binding:n,source:{kind:"resident",buffer:r.scale}}]}#h(t){let n=this.#d(t);if(n?.storage!=="i4"&&n?.storage!=="i4f16")throw new w(`initializer '${this.#l(t)}': i4-resident but has no group_size`);return n.groupSize}#m(t,n){let r=`u${n}:${t.join(",")}`,o=this.#e.paramsCache.get(r);if(o!==void 0)return this.#r+=1,o;let a=this.#e.weights.allocHostWritten(t.byteLength,n);return this.#e.gpu.device.queue.writeBuffer(a,0,t),this.#e.paramsCache.set(r,a),this.#n.push({key:r,buffer:a}),a}};var UR=new Float32Array(1),tM=new Uint32Array(UR.buffer),nM=e=>(tM[0]=(e&65535)<<16,UR[0]),Wc=e=>{let t=e.byteLength/2,n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=new Float32Array(t);for(let o=0;o<t;o+=1)r[o]=nM(n.getUint16(o*2,!0));return r};var Uc=e=>{let t=e&65535,n=t&32768?-1:1,r=t>>10&31,o=t&1023;return r===0?n*o*5960464477539063e-23:r===31?o===0?n*(1/0):Number.NaN:n*(1+o/1024)*2**(r-15)},jc=e=>{let t=e.byteLength/2,n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=new Float32Array(t);for(let o=0;o<t;o+=1)r[o]=Uc(n.getUint16(o*2,!0));return r},jR=e=>Math.f16round(e),zR=e=>{if(e.byteLength%4===0)return e;let t=new Uint8Array(e.byteLength+2);return t.set(e),t};var tb=e=>e.reduce((t,n)=>t*n,1),Va=class extends Error{name="I4Error"},rM=e=>tb(e)/e[0],qR=(e,t,n,r,o)=>{if(t.length===0)throw new Va("i4 weights have no quantization axis (rank 0)");let a=tb(t);if(a%2!==0||e.byteLength*2!==a)throw new Va(`i4 payload of ${e.byteLength} bytes does not match shape [${t.join(",")}] (numel / 2 = ${a/2} bytes are needed)`);let s=rM(t);if(!Number.isInteger(o)||o<1||s%o!==0)throw new Va(`group_size ${o} does not divide the quantization axis (row length) ${s}`);let i=po(t,0,o),d=i[1];if(r.length!==i.length||r.some((p,f)=>p!==i[f]))throw new Va(`scale [${r.join(",")}] is not the group shape of weights [${t.join(",")}], [${i.join(",")}] (group_size=${o})`);if(n.length!==tb(r))throw new Va(`scale element count ${n.length} does not match shape [${r.join(",")}]`);let c=new Float32Array(a),l=s===0?0:a/s,u=0;for(let p=0;p<l;p+=1){let f=p*d;for(let m=0;m<d;m+=1){let g=n[f+m];for(let y=0;y<o;y+=1,u+=1){let h=e[u>>1],b=(u&1)===1?h>>4:h&15;c[u]=Math.fround((b-8)*g)}}}return c};var KR=e=>e.reduce((t,n)=>t*n,1),ii=class extends Error{name="I8Error"},VR=e=>{let t=e.byteLength%4;if(t===0)return e;let n=new Uint8Array(e.byteLength+(4-t));return n.set(e),n},oM=(e,t)=>{if(t.length!==e.length)throw new ii(`scale rank ${t.length} differs from weights [${e.join(",")}] (a keepdim shape is required)`);let n=new Array(e.length).fill(0),r=1;for(let o=e.length-1;o>=0;o-=1){let a=t[o];if(a!==1&&a!==e[o])throw new ii(`scale [${t.join(",")}] axis ${o} cannot be broadcast to weights [${e.join(",")}]`);n[o]=a===1?0:r,r*=a}return n},HR=(e,t,n,r)=>{let o=KR(t);if(e.byteLength!==o)throw new ii(`i8 payload of ${e.byteLength} bytes does not match shape [${t.join(",")}]`);if(n.length!==KR(r))throw new ii(`scale element count ${n.length} does not match shape [${r.join(",")}]`);let a=oM(t,r),s=new DataView(e.buffer,e.byteOffset,e.byteLength),i=new Float32Array(o),d=new Array(t.length).fill(0),c=0;for(let l=0;l<o;l+=1){i[l]=Math.fround(s.getInt8(l)*n[c]);for(let u=t.length-1;u>=0&&(d[u]+=1,c+=a[u],!(d[u]<t[u]));u-=1)c-=a[u]*d[u],d[u]=0}return i};var cf=class extends Error{name="I8a8Error"},nb=127,aM=11754943508222875e-54,sM=Math.fround(1/nb),YR=e=>{if(!Number.isFinite(e))return e;let t=Math.floor(e),n=e-t;return n>.5?t+1:n<.5||t%2===0?t:t+1},zc=(e,t,n)=>{for(let[a,s]of[["rows",t],["dim",n]])if(!Number.isSafeInteger(s)||s<0)throw new cf(`row quantization reference: ${a}=${s} is not a non-negative integer`);if(e.length!==t*n)throw new cf(`row quantization reference: element count ${e.length} does not match rows \xD7 dim = ${t*n}`);let r=new Int8Array(t*n),o=new Float32Array(t);for(let a=0;a<t;a+=1){let s=a*n,i=0,d=!1;for(let l=0;l<n;l+=1){let u=Math.abs(e[s+l]);Number.isNaN(u)?d=!0:u>i&&(i=u)}let c=d?Number.NaN:Math.max(Math.fround(i*sM),aM);o[a]=c;for(let l=0;l<n;l+=1){let u=YR(Math.fround(e[s+l]/c));r[s+l]=Math.max(-nb,Math.min(nb,u))}}return{q:r,scale:o}};var QR=127,iM=Math.fround(1/QR),XR=(e,t,n,r)=>{let o=new Int8Array(n*r);for(let a=0;a<n;a+=1){let s=t[a];for(let i=0;i<r;i+=1){let d=Math.fround(e[a*r+i]-s),c=Math.fround(Math.fround(Math.exp(d))*QR);o[a*r+i]=YR(c)}}return o},ZR=e=>{let{qp:t,vq:n,rowInv:r,vs:o,batch:a,m:s,n:i,d}=e,c=new Float32Array(a*s*d);for(let l=0;l<a;l+=1)for(let u=0;u<s;u+=1){let p=Math.fround(r[l*s+u]*iM);for(let f=0;f<d;f+=1){let m=0;for(let y=0;y<i;y+=1)m+=t[(l*s+u)*i+y]*n[(l*d+f)*i+y];let g=Math.fround(p*o[l*d+f]);c[(l*s+u)*d+f]=Math.fround(Math.fround(m)*g)}}return c},JR=e=>{let{batch:t,m:n,n:r,d:o}=e,a=Math.fround(e.scale),s=zc(e.q,t*n,o),i=zc(e.k,t*r,o),d=new Float32Array(t*n*r);for(let c=0;c<t;c+=1)for(let l=0;l<n;l+=1){let u=Math.fround(s.scale[c*n+l]*a);for(let p=0;p<r;p+=1){let f=0;for(let g=0;g<o;g+=1)f+=s.q[(c*n+l)*o+g]*i.q[(c*r+p)*o+g];let m=Math.fround(i.scale[c*r+p]*a);d[(c*n+l)*r+p]=Math.fround(Math.fround(f)*Math.fround(u*m))}}return d};var ro="attention i8a8 canary",i6=e=>e,d6=1e-5,c6=1e-7,l6=256,dM=e=>e%3,cM=e=>e%4,lM=e=>2+e*37%(l6-2),uM=(e,t)=>t===0?e%2===0?64:-64:t===lM(e)?e%4<2?127:-127:t===1?e*11%31*2-31:2*((e*13+t*5)%31-15),pM=(e,t)=>t===0?e%2===0?127:-127:(t*7+e*5)%67<34?64:-64,fM=(e,t)=>uM(e,t)*2**-dM(e),mM=(e,t)=>pM(e,t)*2**-cM(e),e6=[0,3,8,14,20,25,32,40,48,57,68,84,102,125,169,310],rb=2,t6=e=>(1+e%5)/8,gM=e=>e*53%251-125,hM=e=>.5+e%9*.125,yM=e=>Math.fround(Math.sqrt(1/Math.sqrt(e))),n6=(e,t)=>{let n=new Float32Array(e);for(let r=0;r<e;r+=1)n[r]=t(r);return n},r6=(e,t,n)=>{let r=new Float32Array(e*t);for(let o=0;o<e;o+=1)for(let a=0;a<t;a+=1)r[o*t+a]=n(o,a);return r},bM=e=>{let t=pe(e),n=de(e),r=l6,o=r6(t,r,fM),a=r6(n,r,mM),s=zc(o,t,r),i=zc(a,n,r),d=yM(r);return{rows:t,cols:n,depth:r,scale:d,queryPayload:s.q,keyPayload:i.q,queryScale:s.scale,keyScale:i.scale,expected:JR({q:o,k:a,batch:1,m:t,n,d:r,scale:d})}},wM=e=>{let t=pe(e),n=de(e),r=e.tileK*2,o=new Float32Array(t*r),a=new Float32Array(t*2);for(let u=0;u<t;u+=1){for(let p=0;p<r;p+=1){let f=e6[(p+u)%e6.length];o[u*r+p]=rb-f/64}a[u*2]=rb,a[u*2+1]=t6(u)}let s=new Int8Array(n*r);for(let u=0;u<s.length;u+=1)s[u]=gM(u);let i=n6(n,hM),d=new Float32Array(t).fill(rb),c=n6(t,t6),l=XR(o,d,t,r);return{rows:t,cols:r,depth:n,scores:o,stats:a,valuePayload:s,valueScale:i,expected:ZR({qp:l,vq:s,rowInv:c,vs:i,batch:1,m:t,n:r,d:n})}},o6=(e,t)=>{e.setFloat32(0,t);let n=e.getUint32(0),r=n>>>16&32768,o=(n>>>23&255)-127+15,a=(n&8388607)>>>13;return r|o<<10|a},kM=e=>{let t=new Uint32Array(e.length/2),n=new DataView(new ArrayBuffer(4));for(let r=0;r<t.length;r+=1){let o=o6(n,e[r*2]),a=o6(n,e[r*2+1]);t[r]=(o|a<<16)>>>0}return t},$M=e=>{let t=new Float32Array(e.length*2);for(let n=0;n<e.length;n+=1)t[n*2]=Uc(e[n]&65535),t[n*2+1]=Uc(e[n]>>>16);return t},oo=j.STORAGE|j.COPY_DST,vM=j.STORAGE|j.COPY_SRC,ob=(e,t,n,r)=>{let o=!0,a=!0,s=0,i=0,d,c;for(let l=0;l<n.length;l+=1){t[l]!==n[l]&&(o=!1,d??=`${e}[${l}]: observed ${t[l]} / known answer ${n[l]}`);let u=Math.abs(t[l]-n[l]),p=Math.max(Math.abs(n[l])*d6,c6);u<=p||(a=!1,c??=`${e}[${l}]: observed ${t[l]} / known answer ${n[l]}`),s=Math.max(s,u),i=Math.max(i,u/p)}return{key:e,exact:o,withinBand:a,maxAbsError:s,maxBandRatio:i,mismatch:c??d,output:r}},a6=async(e,t,n,r=i6)=>{let o=e.device,a=t==="dp4a",{qk:s,pv:i}=n,d=bM(s),c=wM(i),l=e.limits.maxComputeWorkgroupsPerDimension,u=async(b,k)=>await e[B].raceDeviceLost(Br(o,`${ro} '${b}'`,()=>o.createComputePipeline({layout:"auto",compute:{module:o.createShaderModule({code:r(k)}),entryPoint:"main"}})),`${ro} '${b}' pipeline creation`),p=[{v4:!0,score:"f32"},{v4:!1,score:"f32"},{v4:!0,score:"f16"}],f=[],m=[];for(let{v4:b,score:k}of p){let x=ap(b,a,k,s);f.push({key:x,score:k,pipeline:await u(x,sp(b,a,k,s))});let v=dp(b,a,k,i);m.push({key:v,score:k,pipeline:await u(v,cp(b,a,k,i))})}let g=[],y=(b,k)=>{let x=o.createBuffer({size:b.byteLength,usage:k});return g.push(x),o.queue.writeBuffer(x,0,b),x},h=b=>{let k=o.createBuffer({size:b,usage:vM});return g.push(k),k};try{je(o);let b,k;try{let A=j.UNIFORM|j.COPY_DST,P=y(ip(d.rows,d.cols,d.depth,d.scale),A),C=y(d.queryPayload,oo),G=y(d.keyPayload,oo),M=y(d.queryScale,oo),O=y(d.keyScale,oo),I=y(lp(c.rows,c.depth,c.cols),A),U=y(c.scores,oo),ee=y(kM(c.scores),oo),he=y(c.stats,oo),ye=y(c.valuePayload,oo),W=y(c.valueScale,oo),V=f.map(({key:Ae,pipeline:ne,score:tt})=>{let dt=d.rows*d.cols*(tt==="f16"?2:4),ie=h(dt);return{key:Ae,pipeline:ne,params:P,bindings:[[1,C],[2,G],[3,ie],[ec,M],[tc,O]],output:ie,outputBytes:dt,workgroups:[D(d.cols,de(s),l,ro),D(d.rows,pe(s),l,ro),1],compare:Oe=>tt==="f16"?ob(Ae,$M(new Uint32Array(Oe)),Float32Array.from(d.expected,jR),new Uint8Array(Oe)):ob(Ae,new Float32Array(Oe),d.expected,new Uint8Array(Oe))}}),te=m.map(({key:Ae,pipeline:ne,score:tt})=>{let dt=c.rows*c.depth*4,ie=h(dt);return{key:Ae,pipeline:ne,params:I,bindings:[[1,tt==="f16"?ee:U],[2,ye],[3,he],[4,ie],[nc,W]],output:ie,outputBytes:dt,workgroups:[D(c.depth,de(i),l,ro),D(c.rows,pe(i),l,ro),1],compare:Oe=>ob(Ae,new Float32Array(Oe),c.expected,new Uint8Array(Oe))}});b=[...V,...te],k=o.createBuffer({size:b.reduce((Ae,ne)=>Ae+ne.outputBytes,0),usage:j.COPY_DST|j.MAP_READ}),g.push(k);let ve=o.createCommandEncoder(),Qe=ve.beginComputePass();for(let Ae of b)Qe.setPipeline(Ae.pipeline),Qe.setBindGroup(0,o.createBindGroup({layout:Ae.pipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:Ae.params}},...Ae.bindings.map(([ne,tt])=>({binding:ne,resource:{buffer:tt}}))]})),Qe.dispatchWorkgroups(...Ae.workgroups);Qe.end();let or=0;for(let Ae of b)ve.copyBufferToBuffer(Ae.output,0,k,or,Ae.outputBytes),or+=Ae.outputBytes;o.queue.submit([ve.finish()])}catch(A){throw await qe(o),A}let x=await e[B].raceDeviceLost(ze(o,ro),`${ro} validation`);if(x!==void 0)throw x;await e[B].raceDeviceLost(k.mapAsync(ut.READ),`${ro} readback`);let v=k.getMappedRange().slice(0);k.unmap();let S=0,_=[];for(let A of b)_.push(A.compare(v.slice(S,S+A.outputBytes))),S+=A.outputBytes;return{dot:t,exact:_.every(A=>A.exact),withinBand:_.every(A=>A.withinBand),maxAbsError:_.reduce((A,P)=>Math.max(A,P.maxAbsError),0),maxBandRatio:_.reduce((A,P)=>Math.max(A,P.maxBandRatio),0),mismatch:(_.find(A=>!A.withinBand)??_.find(A=>A.mismatch!==void 0))?.mismatch,variants:_}}finally{for(let b of g)b.destroy()}},s6={"dp4a-exact":"The dot4I8Packed variant matched the known answer exactly","emu-exact":"Only the dot4I8Packed variant missed the known answer, and the emulated variant matched exactly","band-single-arm":"No arm matched exactly, and only 1 arm fell inside the sanity band","band-both-identical":"Both arms missed an exact match but fell inside the sanity band, and the arms were bit-identical across all 6 variants","band-both-differ":"Both arms missed an exact match but fell inside the sanity band, and the arms differed, so the one closer to the known answer was taken",untrusted:`Both the dot4I8Packed and the emulated variants missed the sanity band of the known answer (relative ${d6} / absolute floor ${c6}), with the rounding differences of the shared f32 epilogue already allowed`},Kc=e=>e.branch==="untrusted"?`${s6[e.branch]}; chose neither (${e.mismatch})`:`${s6[e.branch]}; chose '${e.dot}' (maximum absolute error against the known answer ${e.maxAbsError} / band ratio ${e.maxBandRatio})`,qc=(e,t)=>({dot:e.dot,exact:e.exact,branch:t,maxAbsError:e.maxAbsError,maxBandRatio:e.maxBandRatio}),SM=(e,t)=>e.variants.length===t.variants.length&&e.variants.every((n,r)=>{let o=t.variants[r].output;return n.output.length===o.length&&n.output.every((a,s)=>a===o[s])}),lf=(e,t,n)=>e===void 0&&n&&t==="a8",u6=(e,t,n=i6)=>e[B].withScopeLock(async()=>{let r=await a6(e,"dp4a",t,n);if(r.exact)return qc(r,"dp4a-exact");let o=await a6(e,"emu",t,n);if(o.exact)return qc(o,"emu-exact");if(r.withinBand!==o.withinBand)return qc(r.withinBand?r:o,"band-single-arm");if(r.withinBand)return SM(r,o)?qc(r,"band-both-identical"):qc(o.maxAbsError<r.maxAbsError?o:r,"band-both-differ");let a=o.maxBandRatio<r.maxBandRatio?o:r;return{exact:!1,branch:"untrusted",maxAbsError:a.maxAbsError,maxBandRatio:a.maxBandRatio,mismatch:`dp4a: ${r.mismatch} band ratio ${r.maxBandRatio} / emu: ${o.mismatch} band ratio ${o.maxBandRatio}`}});var p6="a8-without-dp4a",uf=(e,t,n,r)=>{let o=[...e==="a8"?["linearCompute"]:[],...t==="a8"?["convCompute"]:[],...n==="a8"?["attentionCompute"]:[]];if(!(o.length===0||Gs(r)))return`@karume/runtime: this device lacks dp4a (WGSL language feature ${Ud}), so
  the integer dot product of int8 activations (${o.join(" / ")}: "a8") runs emulated.
The values are identical to the dp4a version, but it is not faster than the f32 path (observed slower on Apple Metal).
If you chose it for speed, pass quant explicitly with a preset of the same weights without activation quantization (one whose
Compute column is empty in the Quants table of the model card), or set linearCompute / convCompute / attentionCompute to 'f32'.`};var xM="f16-without-shader-f16",_M="attention-a8-untrusted",f6=e=>({features:[...e.features].toSorted(),wgslLanguageFeatures:[...e.wgslLanguageFeatures].toSorted(),subgroupLanesLinear:e.subgroupLanesLinear,limits:{maxComputeWorkgroupStorageSize:e.limits.maxComputeWorkgroupStorageSize}}),ab=e=>({features:new Set(e.features),wgslLanguageFeatures:new Set(e.wgslLanguageFeatures),subgroupLanesLinear:e.subgroupLanesLinear,limits:e.limits}),AM=e=>`@karume/runtime: this device does not enable the feature '${An}', so
  the f16 compute (${e.join(" / ")}: "f16") runs as "f32".
The numbers are those of the f32 path (toward the reference, not those of f16 compute), and the speed and memory saving of f16 are lost.
To run f16 compute, acquire the device with acquireGpu({ shaderF16: true }) on an adapter that has the feature (a feature can only be requested when the device is created). Where the adapter lists it but its shader-f16 canary failed at acquisition (told then), shaderF16: true turns that miss into an error instead; f16 compute cannot run there.`,sb=e=>e==="none"?"set attentionCompute to 'f32' and attentionScoreStorage to 'f32'":e==="f16"?"set attentionCompute to 'f32'":"set attentionCompute to 'f32' or 'f16'",RM=(e,t)=>{let n=t==="none";return`@karume/runtime: the i8a8 canary of fused attention cannot trust this device's integer attention, so
  attentionCompute "a8" runs as "f32"${n?' (and attentionScoreStorage "none" as "f32")':""}.
  ${Kc(e)}
The numbers are those of the f32 attention (toward the reference), and the speed of a8 attention is lost${n?" (S is stored again, in f32)":""}. Linear and conv3d a8 are not checked by this canary and keep their int8 path.
To choose the attention path yourself, and drop this warning, ${sb(t)}.`},Vc=(e,t)=>m6(e,t,void 0),m6=(e,t,n)=>{let r=[],o=[];e.linearCompute==="f16"&&o.push("linearCompute"),e.attentionCompute==="f16"&&o.push("attentionCompute");let a=o.length>0&&!t.features.includes(An);a&&r.push({key:xM,switched:o,message:AM(o)});let s=a?{...e,...e.linearCompute==="f16"?{linearCompute:"f32"}:{},...e.attentionCompute==="f16"?{attentionCompute:"f32"}:{}}:e,i=n?.branch==="untrusted"&&s.attentionCompute==="a8",d=s.attentionScoreStorage==="none";i&&r.push({key:_M,switched:d?["attentionCompute","attentionScoreStorage"]:["attentionCompute"],message:RM(n,s.attentionScoreStorage)});let c=i?{...s,attentionCompute:"f32",...d?{attentionScoreStorage:"f32"}:{}}:s,l=uf(c.linearCompute??"f32",c.convCompute??"f32",c.attentionCompute??"f32",new Set(t.wgslLanguageFeatures));return l!==void 0&&r.push({key:p6,switched:[],message:l}),{options:c,switches:r}},Hc=(e,t)=>ib(e,t,void 0),ib=(e,t,n)=>{let r=m6(t,f6(e),n);for(let{key:o,message:a}of r.switches)e[B].warnOnce(o,a);return r};var pf=class{#e;#t;#n;#r=new Map;#a=0;#s=new Map;constructor(t,n,r){if(!Number.isSafeInteger(t)||t<1)throw new w(`expert host tier: budget ${t} is not a positive safe integer`);this.#e=t,this.#t=n,this.#n=r}get heldExperts(){return this.#r.size}get heldBytes(){return this.#a}fill(t,n,r,o){let a=this.#s;if(a===void 0)throw new w("expert host tier: filled after construction (broken bookkeeping)");let s=this.#o(t);if(r<0||r+o.byteLength>s)throw new w(`expert host tier: a range [${r}, ${r+o.byteLength}) of expert ${n} of layer ${t} lies outside its ${s}-byte entry (broken bookkeeping)`);let i=this.#d(t,n),d=this.#r.get(i);if(d===void 0){if(this.#a+s>this.#e)return;d=new Uint8Array(s),this.#r.set(i,d),this.#a+=s}d.set(o,r),a.set(i,(a.get(i)??0)+o.byteLength)}seal(){let t=this.#s;if(t!==void 0){for(let[n,r]of this.#r)if(t.get(n)!==r.byteLength)throw new w(`expert host tier: expert ${n%this.#t} of layer ${Math.floor(n/this.#t)} was filled with ${t.get(n)??0} of its ${r.byteLength} bytes (broken bookkeeping)`);this.#s=void 0}}get(t,n){this.#i();let r=this.#d(t,n),o=this.#r.get(r);if(o!==void 0)return this.#r.delete(r),this.#r.set(r,o),o}put(t,n,r){this.#i();let o=this.#d(t,n),a=this.#o(t);if(r.byteLength!==a||this.#r.has(o))throw new w(`expert host tier: expert ${n} of layer ${t} put ${this.#r.has(o)?"while held":`as ${r.byteLength} bytes, not ${a}`} (broken bookkeeping)`);if(!(a>this.#e)){this.#r.set(o,r),this.#a+=a;for(let[s,i]of this.#r){if(this.#a<=this.#e)break;this.#r.delete(s),this.#a-=i.byteLength}}}clear(){this.#r.clear(),this.#a=0,this.#s=void 0}#i(){if(this.#s!==void 0)throw new w("expert host tier: used before construction sealed it (broken bookkeeping)")}#o(t){let n=this.#n[t];if(n===void 0)throw new w(`expert host tier: no layer ${t} (broken bookkeeping)`);return n}#d(t,n){if(!Number.isSafeInteger(n)||n<0||n>=this.#t)throw new w(`expert host tier: expert ${n} is not in [0, ${this.#t}) (broken bookkeeping)`);return t*this.#t+n}};var ff=class{slots;slotBytes;#e;#t;constructor(t,n){if(t.length===0)throw new w("expert staging ring: no slot (broken bookkeeping)");this.slots=t.length,this.slotBytes=n,this.#e=t,this.#t=t.map(()=>Promise.resolve(void 0))}async acquire(t,n){let o=(await n[B].raceDeviceLost(Promise.all(this.#t.slice(0,this.#n(t))),"expert load: staging ring")).find(a=>a!==void 0);if(o!==void 0)throw new w(`expert staging ring: a slot cannot be written (${o.name}: ${o.message})`)}stage(t){return this.#n(t.length),t.map((n,r)=>{if(n.byteLength>this.slotBytes)throw new w(`expert staging ring: an entry of ${n.byteLength} bytes does not fit a ${this.slotBytes}-byte slot (broken bookkeeping)`);let o=this.#e[r];return this.#t[r]=Promise.resolve(new w(`slot ${r} was staged but not mapped again (a round failed between them)`)),new Uint8Array(o.getMappedRange(0,this.slotBytes),0,n.byteLength).set(n),o.unmap(),o})}remap(t){for(let n=0;n<this.#n(t);n+=1)this.#t[n]=this.#e[n].mapAsync(ut.WRITE).then(()=>{},r=>r instanceof Error?r:new Error(String(r)))}#n(t){if(!Number.isSafeInteger(t)||t<1||t>this.slots)throw new w(`expert staging ring: a round of ${t} experts in ${this.slots} slots (broken bookkeeping)`);return t}};var db=e=>yu(e[B].geometryProfile??Nv(e.adapterInfo));var gf=j.STORAGE|j.COPY_DST|j.COPY_SRC,mf=(e,t)=>{let n=e.scale;if(n===void 0)throw new w(`initializer '${e.name}': storage ${t} but no scale`);return{bytes:n.bytes,values:new Float32Array(n.bytes.buffer,n.bytes.byteOffset,n.bytes.byteLength/4),shape:n.shape}},PM=(e,t,n,r)=>{if(e.shape[0]!==t)return e;let o=e.shape[1];return{values:e.values.subarray(n*o,(n+r)*o),shape:[r,o]}},EM=(e,t,n)=>e.map((r,o)=>o===n?t:1),OM=(e,t,n,r)=>{if(n[0]!==t[r]||n[1]!==1)throw new w(`initializer '${e}': scale [${n.join(",")}] is not, for weight [${t.join(",")}] on axis ${r}, the per-channel shape [${t[r]},1]`)},BM=e=>e===void 0?"weight upload":`${e} weight upload`,CM=(e,t)=>(e!==void 0&&t instanceof Error&&(t.message=`${e}: ${t.message}`),t),TM=(e,t)=>e.then(n=>n===void 0?{failed:!1}:(t(),{failed:!0,error:n}),n=>(t(),{failed:!0,error:n})),g6=async e=>{for(let t of e){let n=await t;if(n.failed)return n}return{failed:!1}},IM=async(e,t,n,r,o,a)=>{if(!lf(t,n,o))return;let s=await e[B].attentionI8a8Dot(()=>u6(e,{qk:a.i8a8.attentionQk,pv:a.i8a8.attentionPv})),i=NM(s,r);return i!==void 0&&e[B].warnOnce(i.key,i.message),s},NM=(e,t)=>{if(!(e.branch==="dp4a-exact"||e.branch==="untrusted"))return e.branch==="emu-exact"?{key:"attention-a8-emu-exact",message:`@karume/runtime: the i8a8 canary of fused attention found that the dot4I8Packed variant misses the known answer on this device, so
  a8 attention runs emulated (':dp4aEmu' in the pipeline keys).
  ${Kc(e)}
The emulated variant matches the known answer exactly, so the numbers are right, but a8 attention is slower than with dot4I8Packed.
Linear and conv3d a8 are not checked by this canary and keep dot4I8Packed on this device.`}:{key:"attention-a8-inexact",message:`@karume/runtime: the i8a8 canary of fused attention did not match the known answer exactly.
  ${Kc(e)}
a8 attention on this device is not bit-identical with other machines (the difference is inside the sanity band,
at the level of rounding differences in the shared f32 epilogue). If you need bit identity,
${sb(t)}.`}},GM=e=>{if(typeof e!="object"||e===null)return e;let t=e.slots;return{slots:typeof t!="number"&&Array.isArray(t)?Array.from(t):t,hostBytes:e.hostBytes}},MM=e=>Array.isArray(e)?Array.from(e):e,LM=e=>Array.isArray(e)?Array.from(e):e,DM=e=>({submitPolicy:e.submitPolicy===void 0?void 0:Jg(e.submitPolicy),numerics:c3(e.numerics),linearCompute:e.linearCompute,convCompute:e.convCompute,attentionCompute:e.attentionCompute,attentionScoreStorage:e.attentionScoreStorage,fullStateStorage:e.fullStateStorage,packedStaticQuantize:e.packedStaticQuantize,integerGemv:e.integerGemv,linearGemvRowsThreadTarget:e.linearGemvRowsThreadTarget,planBackingBudgetBytes:e.planBackingBudgetBytes,attentionRowBlockMaxBytes:e.attentionRowBlockMaxBytes,sharedWeights:e.sharedWeights,expertCache:GM(e.expertCache),fusionRules:MM(e.fusionRules),[to]:e[to],[Ln]:p3(e[Ln]),[Qs]:e[Qs],[Xs]:LM(e[Xs])}),h6=async(e,t,n,r,o,a)=>{let s=DM(o);Te(e,"Session construction");let i=Zo(s);if(i!==void 0)throw new w(i);let d=Ys(s.fusionRules),c=s.expertCache===void 0?void 0:Up(t,n,s.expertCache),l=c===void 0?void 0:v3(c,a),u=hn(s),p={linearCompute:u.linearCompute,attentionCompute:u.attentionCompute,attentionScoreStorage:u.attentionScoreStorage},f=db(e),m=Gs(e.wgslLanguageFeatures),g=await IM(e,s[to],p.attentionCompute,p.attentionScoreStorage,m,f),{options:y,switches:h}=ib(e,s,g),b=Js(y,d),{rmsNormReduce:k,linearGemvReduce:x}=b,{convCompute:v,stateAttentionReduce:S,fullStateStorage:_,planBackingBudgetBytes:A}=hn(y),P=s.linearGemvRowsThreadTarget;if(k==="subgroup32"&&(!e.features.has("subgroups")||!e.features.has("subgroup-size-control")||!e.wgslLanguageFeatures.has("subgroup_id")))throw new w("the subgroup RMS reduction (REORDER_STRATEGIES.rmsNorm) requires acquireGpu({ subgroups: true })");if(x==="parallel-subgroup32"&&(!e.features.has("subgroups")||!e.features.has("subgroup-size-control")||!e.wgslLanguageFeatures.has("subgroup_id")))throw new w("the subgroup GEMV (REORDER_STRATEGIES.linearGemv) requires acquireGpu({ subgroups: true })");k3(c?.residency??n,e.limits);let C=w3(t,n,e,s.sharedWeights),G=s[to]??(m?g?.dot??"dp4a":"emu"),M=new $u(e,s.submitPolicy),O=new is(e.device,()=>M.flush()),I=new Map,U=new Map,ee=v==="a8"?Qd(t):new Set,he=new Map,ye=0,W=0,V=0,te=0,ve=0,Qe=0,or=0,Ae=0,ne=0,tt=be=>{let Be=performance.now(),Ne=be();return ve+=performance.now()-Be,Ne},dt=be=>{let Be=performance.now(),Ne=be();return ve+=performance.now()-Be,Ne},ie=be=>{let Be=performance.now(),Ne=O.allocHostWritten(be,gf);return Qe+=performance.now()-Be,Ne},Oe=(be,Be,Ne)=>{let Ot=performance.now();e.device.queue.writeBuffer(be,Ne,Be),or+=performance.now()-Ot,Ae+=Be.byteLength},Xa=l?.reader.verified===!1?new Map:void 0,yi=(be,Be)=>{let{experts:Ne}=be,Ot=be.layers.map((tn,Za)=>{let{slots:ra}=tn,wl=ie(be.tableBytes);Oe(wl,new Uint8Array(new Int32Array(Ne).fill(-1).buffer),0);let We=tn.weights.map((Z,bn)=>{let rt=ie(Math.max(4,ra*Z.codesBytes));I.set(Z.name,rt);let we;return Z.storage!=="f32"&&(we=ie(Math.max(4,ra*Z.stepsBytes)),U.set(Z.name,Z.storage==="i4"?{storage:"i4",scale:we,groupSize:Z.groupSize}:{storage:"i4f16",scale:we,groupSize:Z.groupSize}),ye+=ra*(Z.codesBytes+Z.stepsBytes)),{...Z,layer:Za,codes:rt,steps:we,ranges:Be.ranges[Za][bn]}});return{index:tn.index,slots:ra,table:wl,weights:We,entryBytes:tn.entryBytes}}),{ring:na}=be,bl=Array.from({length:na.slots},()=>{let tn=performance.now(),Za=O.allocHostUpload(na.slotBytes);return Qe+=performance.now()-tn,Za});return{experts:Ne,picks:be.picks,layers:Ot,byIndex:new Map(Ot.map(tn=>[tn.index,tn])),declaredOutputs:be.declaredOutputs,reader:Be.reader,digests:Xa,host:be.hostBytes===void 0?void 0:new pf(be.hostBytes,Ne,Ot.map(tn=>tn.entryBytes)),ring:new ff(bl,na.slotBytes)}},me,nt=new Map,ao=[];try{for(let{name:Be,shared:Ne}of C){let Ot=Ne[B];Ot.retain(),ao.push(Ne),I.set(Be,Ot.buffer),Ot.resident!==void 0&&U.set(Be,Ot.resident)}if(c!==void 0&&l!==void 0){je(e.device);try{me=yi(c,l)}catch(Ne){throw await qe(e.device),Ne}let Be=await ze(e.device,"expert pool allocation");if(Be!==void 0)throw Be;for(let Ne of me.layers)for(let Ot of Ne.weights)nt.set(Ot.name,Ot)}let be=performance.now();for await(let Be of r){te+=performance.now()-be,V+=1;let Ne=BM(Be.origin),Ot=We=>{let Z=We.name,bn=t.initializers[Z],rt=We.payload,we=n.get(Z);if(we===void 0)throw new w(`initializer '${Z}': no residency class`);if(we.seat==="shared"||bn.storage===void 0)throw new w(`initializer '${Z}': declared shared but has a tensor`);let Ja=bn.storage,ct=Wn(Ja.codec),so=t.values[Z].shape.map(Number),Wf=so[0],Xe=We.piece,bi=Xe===void 0?so:[Xe.rows,...so.slice(1)],Uf=bi[0],Jb=Xe===void 0?we.payloadBytes:Uf*(we.payloadBytes/Wf);if(rt.byteLength!==Jb)throw new w(`initializer '${Z}': ${Jb} bytes from the declaration, but the actual tensor has ${rt.byteLength} bytes`);if(nt.has(Z)){if(we.seat!=="raw"&&(Xe===void 0||Xe.first)&&We.scale===void 0)throw new w(`initializer '${Z}': storage ${ct} but no scale`);return}let TP=we.seat==="expanded"?we.expandedBytes:we.payloadBytes,IP=Xe===void 0?0:Xe.rowOffset*(TP/Wf),ew=Xe===void 0||Xe.last,tw=()=>{if(Xe===void 0)return mf(We,ct);if(Xe.first){let yt=mf(We,ct);he.set(Z,{values:new Float32Array(yt.values),shape:yt.shape})}let qt=he.get(Z);if(qt===void 0)throw new w(`initializer '${Z}': the piece scale was not carried over from piece 1`);return PM(qt,Wf,Xe.rowOffset,Uf)},zt=rt;if((ct==="f16"||ct==="bf16")&&(we.seat===ct?(zt=ew?zR(rt):rt,U.set(Z,{storage:ct}),ye+=zt.byteLength):(zt=tt(()=>ct==="f16"?jc(rt):Wc(rt)),W+=zt.byteLength)),ct==="i8"||ct==="i2"){let qt=Ja.rowAxis??0;if(we.seat==="i8"||we.seat==="i2"){if(Xe===void 0||Xe.first){let io=mf(We,ct);OM(Z,so,io.shape,we.rowAxis),ye+=io.bytes.byteLength;let rw=ie(Math.max(4,io.bytes.byteLength));io.bytes.byteLength>0&&Oe(rw,io.bytes,0),U.set(Z,{storage:ct,scale:rw,...ee.has(Z)?{layout:"conv3d-tap-major"}:{}})}let yt=ee.has(Z)?dt(()=>c0(rt,Uf,so[1],so[2]*so[3]*so[4])):rt;zt=ew?VR(yt):yt,ye+=zt.byteLength}else{let yt=tw(),io=EM(bi,yt.shape[0],qt);zt=tt(()=>ct==="i2"?Fk(rt,bi,yt.values,io):HR(rt,bi,yt.values,io)),W+=zt.byteLength}}if(ct==="i4"||ct==="i4f16")if(we.seat==="i4"||we.seat==="i4f16"){if(ye+=zt.byteLength,Xe===void 0||Xe.first){let qt=mf(We,ct);ye+=qt.bytes.byteLength;let yt=ie(Math.max(4,qt.bytes.byteLength));qt.bytes.byteLength>0&&Oe(yt,qt.bytes,0),U.set(Z,we.seat==="i4"?{storage:"i4",scale:yt,groupSize:we.groupSize}:{storage:"i4f16",scale:yt,groupSize:we.groupSize})}}else{if(ct==="i4f16")throw new w(`initializer '${Z}': int4-sym-g-f16 planned as '${we.seat}' (broken bookkeeping)`);{let qt=Ja.groupSize;if(qt===void 0)throw new w(`initializer '${Z}': storage i4 but no groupSize`);let yt=tw();zt=tt(()=>qR(rt,bi,yt.values,yt.shape,qt)),W+=zt.byteLength}}if(Xe===void 0)I.set(Z,ie(Math.max(4,zt.byteLength)));else if(Xe.first){let qt=we.seat==="expanded"?we.expandedBytes:we.payloadBytes+(4-we.payloadBytes%4)%4;I.set(Z,ie(Math.max(4,qt)))}let nw=I.get(Z);if(nw===void 0)throw new w(`initializer '${Z}': piece 1 buffer is not in the ledger`);zt.byteLength>0&&Oe(nw,zt,IP),Xe?.last===!0&&he.delete(Z)},na=[],bl=!1,tn=()=>{bl=!0};be=performance.now();try{for await(let We of Be.items){if(bl)break;te+=performance.now()-be,je(e.device);try{Ot(We)}catch(bn){throw await qe(e.device),CM(Be.origin,bn)}na.push(TM(ze(e.device,`${Ne} for initializer '${We.name}'`),tn)),be=performance.now();let Z=nt.get(We.name);if(Z!==void 0){let bn=We.piece,rt=bn===void 0?{first:0,count:Z.ranges.codes.length}:{first:bn.rowOffset,count:bn.rows},we=bn===void 0||bn.first?We.scale?.bytes:void 0;Xa!==void 0&&await M3(Xa,Z,rt,We.payload,we);let Ja=me?.host;Ja!==void 0&&L3(Ja,Z,rt,We.payload,we)}}}catch(We){let Z=await g6(na);throw Z.failed?Z.error:We}te+=performance.now()-be;let Za=performance.now(),ra=await g6(na);if(ne+=performance.now()-Za,ra.failed)throw ra.error;e.device.queue.submit([]);let wl=performance.now();await e[B].raceDeviceLost(e.device.queue.onSubmittedWorkDone(),Ne),ne+=performance.now()-wl,be=performance.now()}me?.host?.seal(),Te(e,"Session construction")}catch(be){await O.destroy().catch(()=>{});for(let Be of ao)Be[B].release();throw be}return{gpu:e,graph:c?.graph??t,cache:new ql(e[B].pipelines()),scheduler:M,transientLimits:{maxBufferSize:e.limits.maxBufferSize,maxStorageBufferBindingSize:e.limits.maxStorageBufferBindingSize,offsetAlignment:e.device.limits.minStorageBufferOffsetAlignment},weights:O,weightBuffers:I,residency:n,sharedWeights:ao,paramsCache:new Map,prepared:new Map,residentWeights:U,storage:{residentCompressedBytes:ye,hostExpandedBytes:W},buildStats:{partCount:V,supplyWaitMs:te,decodeMs:ve,bufferCreateMs:Qe,writeBufferIssueMs:or,uploadedBytes:Ae,uploadFenceMs:ne},convCompute:v,attentionDevice:js(e,f),stateAttentionReduce:S,fullStateStorage:_,linearGemvRowsThreadTarget:P,planBackingBudgetBytes:A,linearI8a8Dot:s[to]??(m?"dp4a":"emu"),attentionI8a8Dot:G,...b,requestedSeats:p,deviceSwitches:h,fusionRules:d,geometryProfile:f,useCounts:Ds(t),dtypes:h0(t),outputNames:new Set((c?.graph??t).outputs),expertPool:me}};var FM={f32:Float32Array,i32:Int32Array,bool:Uint32Array},y6=(e,t,n,r)=>{switch(e){case"f32":return{dtype:e,shape:t,data:new Float32Array(n,0,r)};case"i32":return{dtype:e,shape:t,data:new Int32Array(n,0,r)};case"bool":return{dtype:e,shape:t,data:new Uint32Array(n,0,r)}}},WM=e=>[...e.pinned].reduce((t,n)=>t+e.slots[n].byteLength,0),b6=e=>{let t=new Map,n=Object.create(null),r=new Map;for(let[o,a]of Object.entries(e))t.set(o,a),a instanceof Cr?r.set(o,a):n[o]=[...a.shape];return{values:t,inputShapes:n,residentInputs:r}},UM=e=>e.size===0?void 0:new Set(e.keys()),cb=(e,t,n)=>{if(e.disposed)throw new w(`${n}: disposed resident tensor '${e.label}' is unusable`);if(e[B].owner!==t)throw new kt(`${n}: resident tensor '${e.label}' is owned by another GpuContext (identifiers are numbered independently per GpuContext, so passing one across contexts makes the keys of derived plans collide)`)},jM=(e,t,n)=>({slots:new Map([...e[B].slots].map(([r,o])=>[r,o.buffer])),lengths:e[B].lengths,past:t,query:n}),zM=e=>{for(let t of e)t[B].releaseBound();e.length=0},w6=(e,t)=>{let n=[];try{for(let[r,o]of e)cb(o,t,r),o[B].retainUse(),n.push(o)}catch(r){throw Qc(n),r}return n},Qc=e=>{for(let t=e.length-1;t>=0;t-=1)e[t][B].releaseUse();e.length=0},Yc=(e,t)=>{let n=e.get(t);if(n===void 0)throw new w(`Value '${t}' has no resolved shape in the execution plan`);return n},k6=e=>Math.max(4,e*4),$6=e=>e===void 0?void 0:{start:e.start,end:e.end},v6=e=>{let t=e.bidirectionalRows;if(t===void 0)return;let n=`run: generation.bidirectionalRows [${t.start}, ${t.end})`;if(!Number.isInteger(t.start)||!Number.isInteger(t.end)||t.start<0||t.start>=t.end||t.end>e.queryLength)throw new w(`${n} is not a block of the run's ${e.queryLength} rows`);if(e.commit==="deferred"||e.chain===!0)throw new w(`${n} needs an immediate run`);let r=e.context[B];if(r.borrowing)throw new w(`${n} cannot be given for a borrowing context`);if(r.slidingSlots.size===0)throw new w(`${n} needs sliding slots`);let o=Math.min(...r.slidingSlots.values());if(t.end-t.start>o)throw new w(`${n} is longer than the sliding window ${o}`)},S6=e=>{if(e?.commit!==void 0&&e.commit!=="immediate"&&e.commit!=="deferred")throw new w(`run: generation.commit ${_e(e.commit)} must be 'immediate' or 'deferred'`);if(e?.commit==="deferred"){if(e.context[B].borrowing)throw new w("run: generation.commit 'deferred' cannot be given for a run of a borrowing context (a borrower does not advance a logical length, so there is nothing to commit to)");let t=e.context.slidingSlack;if(t!==void 0&&e.queryLength>t)throw new w(`run: queryLength ${e.queryLength} of a deferred generation run exceeds the sliding ring's slack ${t} (rejected rows would overwrite live past KV)`)}if(e?.chain!==void 0&&e.chain!==!0&&e.chain!==!1)throw new w(`run: generation.chain ${_e(e.chain)} must be a boolean`);if(e?.chain===!0&&e.commit!=="deferred")throw new w("run: generation.chain needs commit 'deferred' (a chained run's rows are committed by context.commit(rows) together with the range it extends)")},qM={admit:()=>{},settle:e=>e},x6=e=>`Session.${e} is refused under SessionOptions.expertCache: a pick whose expert is not resident contributes 0, so run through session.expertCache.run, which returns the routing and the miss count`,_6=(e,t)=>{let n=e.context[B];return e.chain!==!0?(n.acquireRun(t===void 0?void 0:"batch"),e):{...e,chained:n.acquireChainedRun(e.queryLength,t)}},KM=12,A6=()=>({params:[],prepared:[],backings:[]}),lb=class e{#e;#t;#n;#r;#a;#s;#i;#o=new Map;#d=0;#c=[];#l=new Set;#p=0;#g=0;#u=Promise.resolve();#f=0;#h;#m=0;#y;#b;constructor(t){this.#e=t,this.#i=new df(t),this.#b=t.expertPool===void 0?void 0:new Vp(t.expertPool,{gpu:t.gpu,run:(n,r,o,a)=>this.#w(n,r,o,a),serialize:n=>this.#S(n),disposed:()=>this.#y!==void 0})}static async build(t,n,r,o,a,s){return new e(await h6(t,n,r,o,a,s))}get expertCache(){return this.#b}run(t,n={},r){return this.#b!==void 0?Promise.reject(new w(x6("run"))):this.#w(t,n,r,qM)}#w(t,n,r,o){if(this.#y!==void 0)return Promise.reject(new w("Cannot run on a disposed Session"));let a,s,i,d,c;try{if(a=r===void 0?void 0:{context:r.context,queryLength:r.queryLength,commit:r.commit,chain:r.chain,bidirectionalRows:$6(r.bidirectionalRows)},S6(a),a!==void 0&&v6(a),s=a?.context[B],i=b6(t),d={...n},this.#y!==void 0)throw new w("Cannot run on a disposed Session");Te(this.#e.gpu,"run acceptance");let u=[];for(let[p,f]of i.residentInputs)u.push([`Input '${p}'`,f]);c=w6(u,this.#e.gpu)}catch(u){return Promise.reject(u)}let l;try{l=a===void 0?void 0:_6(a,void 0)}catch(u){return Qc(c),Promise.reject(u)}return this.#f+=1,this.#S(async()=>{try{return o.admit(),o.settle(await this.#T(i,d,l))}finally{Qc(c),s?.releaseRun(l?.chained),this.#f-=1}})}enqueue(t,n){return this.#x(t,n,void 0)}enqueueRead(t,n){let r=Promise.withResolvers();r.promise.catch(()=>{});let o=this.#x(t,n,r);return o.catch(a=>r.reject(a)),{admitted:o,outputs:r.promise}}#A(t){if(this.#y!==void 0)throw new w("Cannot run on a disposed Session");if(this.#b!==void 0)throw new w(x6("enqueue"));if(Te(this.#e.gpu,"enqueue acceptance"),this.#h===t)throw new Ge("A batch holding an enqueueRead cannot take enqueues from the same Session until it settles (a later enqueue overwriting the output slot read at settlement would give silently wrong values)");if(this.#f>0)throw new Ge(`Cannot enqueue on a Session with ${this.#f} unsettled runs (the batch span waits for the enqueue to settle while holding the errorScope section lock, that enqueue waits for the earlier run, and the run waits for that lock = self-deadlock). Await the run before opening the batch, or use only enqueue inside the span`)}#x(t,n,r){let o,a;try{o=n.batch,this.#A(o),a=o[B]}catch(y){return Promise.reject(y)}let s,i,d,c;try{s=b6(t);let y=n.generation;i={batch:o,...y===void 0?{}:{generation:{context:y.context,queryLength:y.queryLength,commit:y.commit,chain:y.chain,bidirectionalRows:$6(y.bidirectionalRows)}},bindings:{...n.bindings},...n.copyOutputs===void 0?{}:{copyOutputs:{...n.copyOutputs}}},this.#A(i.batch),S6(i.generation),i.generation!==void 0&&v6(i.generation),c=i.generation?.context[B];let h=[];for(let[b,k]of s.residentInputs)h.push([`Input '${b}'`,k]);for(let[b,k]of Object.entries(i.copyOutputs??{}))h.push([`copyOutputs '${b}'`,k]);d=w6(h,this.#e.gpu)}catch(y){return Promise.reject(y)}let l=!1,u;try{u=i.generation===void 0?void 0:_6(i.generation,o),l=u!==void 0,a.enter(this.#e.gpu)}catch(y){return l&&c?.releaseRun(u?.chained),Qc(d),Promise.reject(y)}let p=u===void 0?i:{...i,generation:u},f=u?.chained,m;c!==void 0&&a.onSettled({complete:()=>m?.complete(),fail:y=>m?.fail(y),release:()=>c.releaseRun(f)});let g=A6();return a.onSettled({complete:()=>{},fail:(y,h)=>this.#ee(g,h),release:()=>{}}),r!==void 0&&(this.#h=o,a.onSettled({complete:()=>{},fail:()=>{},release:()=>{this.#h===o&&(this.#h=void 0)}})),this.#S(async()=>{let y;try{m=await this.#$(s,p,r,g)}catch(h){throw y={cause:h},h}finally{Qc(d),a.leave(y)}})}createGenerationContext(t){return this.#B(()=>Cp.create(this.#O(),t),"Cannot create a GenerationContext on a disposed Session")}#O(){return{gpu:this.#e.gpu,graph:this.#e.graph,fullStateStorage:this.#e.fullStateStorage,flush:()=>this.#e.scheduler.flush(),releaseDestroyed:()=>this.#e.scheduler.releaseDestroyed(),serialize:t=>this.#S(t),forget:t=>{this.#l.delete(t)},adopt:(t,n)=>this.#B(t,n)}}async#B(t,n){if(this.#y!==void 0)throw new w(n);let r=await t();if(this.#y!==void 0)throw await r.dispose(),new w(n);return this.#l.add(r),this.#p+=1,r}exportWeight(t){if(this.#y!==void 0)throw new w("Cannot lend weights from a disposed Session");let{graph:n,residency:r,weightBuffers:o,residentWeights:a,gpu:s}=this.#e;if(!Object.hasOwn(n.initializers,t))throw new w(`exportWeight: initializer '${t}' not in the graph`);let i=r.get(t);if(i===void 0)throw new w(`exportWeight: initializer '${t}' has no residency class`);if(i.seat==="shared")throw new w(`exportWeight: initializer '${t}' is itself borrowed by this Session (borrowed weights are not re-exported \u2014 borrow directly from the lender)`);let d=o.get(t);if(d===void 0)throw new w(`exportWeight: initializer '${t}' has no weight buffer in the ledger`);let c=n.initializers[t].storage?.codec;if(c===void 0)throw new w(`exportWeight: initializer '${t}' has no storage (broken bookkeeping)`);return new _c({initializer:t,gpu:s,buffer:d,resident:a.get(t),seat:i.seat,rowAxis:i.seat==="i8"||i.seat==="i2"?i.rowAxis:void 0,codec:c,shape:n.values[t].shape.map(Number),dtype:n.values[t].dtype,retain:()=>{if(this.#y!==void 0)throw new w("Cannot borrow weights of a disposed Session");this.#m+=1},release:()=>{if(this.#m<1)throw new w("Session: weight borrow count released too many times (broken runtime-internal bookkeeping)");this.#m-=1}})}dispose(){try{for(let t of this.#l)t[B].assertCanDispose();if(this.#h!==void 0)throw new w("dispose: this Session is waiting for the final settlement of a batch for an enqueueRead readback (dispose it after finish)")}catch(t){return Promise.reject(t)}return this.#m>0&&this.#y===void 0?Promise.reject(new w(`dispose: this Session has ${this.#m} weights lent out (the borrowing Sessions' bind groups hold them). Dispose the borrowers first`)):this.#k()}#k(){return this.#y??=this.#S(async()=>{try{await this.#e.weights.destroy()}finally{this.#b?.release(),this.#te(),this.#N();for(let t of this.#e.sharedWeights)t[B].release()}await this.#e.scheduler.releaseDestroyed()}),this.#y}diagnostics(){return{pipelineCount:this.#e.cache.usedCount,devicePipelineCount:this.#e.cache.deviceCount,submit:this.#e.scheduler.stats,weights:this.#e.weights.stats,storage:this.#e.storage,buildStats:this.#e.buildStats,geometryProfile:this.#e.geometryProfile.id,deviceSwitches:this.#e.deviceSwitches,lastRun:this.#t,lastRunTiming:this.#e.scheduler.timing,lastRunFusions:this.#n,lastRunParams:this.#r,lastRunPrepared:this.#a,lastRunPipelines:this.#s===void 0?void 0:__(this.#s),planBacking:{residentBytes:[...this.#o.values()].reduce((t,n)=>t+n.bytes,0),inputBytes:[...this.#o.values()].reduce((t,n)=>t+n.inputBytes,0),retainedCount:this.#o.size,buildCount:this.#d},stateBacking:{residentBytes:[...this.#l].reduce((t,n)=>t+n[B].bytes,0),contextCount:this.#p,rebindCount:this.#g}}}#S(t){let n=this.#u.then(t);return this.#u=n.then(()=>{},()=>{}),n}#R(t,n,r){let o=t===void 0?void 0:new Map([...t.context[B].slots].map(([m,g])=>[m,g.shape])),a=t===void 0?0:t.context[B].pastLength(t.chained),s=t===void 0?void 0:{context:t.context,encoding:jM(t.context,a,t.queryLength)},{inputShapes:i,residentInputs:d}=n,c=S0(this.#e.graph,i,r,UM(d));t!==void 0&&Ju(t.context[B].bindings,c);let l=`${this.#C(c,d,o)}${t?.bidirectionalRows===void 0?"":"|bidir"}`,u=this.#E(l),p=u??this.#I(c,o),f=p.shapes;return this.#n=p.fusions,this.#a=void 0,this.#s=void 0,this.#t=void 0,this.#r=void 0,this.#i.resetParamsStats(),{stateShapes:o,pastLength:a,face:s,preparedKey:l,prepared:u,derived:p,shapes:f}}async#T(t,n,r){let{gpu:o,graph:a,scheduler:s}=this.#e;if(r!==void 0&&!this.#l.has(r.context))throw new w("The run's GenerationContext is not in this Session's live set (a context created by another Session, or already disposed)");let{stateShapes:i,pastLength:d,face:c,preparedKey:l,prepared:u,derived:p,shapes:f}=this.#R(r,t,n),m=c?.encoding,g,{residentInputs:y}=t,h=o.device,b=!o.gpuTimingEnabled&&a.outputs.length>0,k=new is(h,b?()=>(s.submitPending(),Promise.resolve()):()=>s.flush()),x=new Map,v=[],S=async()=>await o[B].withScopeLock(async()=>{s.resetTiming();let _,A,P,C=A6(),G=!1,M;try{je(h);let O=!1;try{let I,U;if("recipes"in p){I=p.recipes,U=p.generation;let W=a.inputs.map(te=>this.#q(te.name,t.values.get(te.name),f));this.#o.has(l)||(h.queue.submit([]),await o[B].raceDeviceLost(h.queue.onSubmittedWorkDone(),"the release wait before building a slot backing"));let V=this.#j(l,I,f,y);A=V.backing,V.built&&C.backings.push({key:l,build:V.backing.build}),a.inputs.forEach((te,ve)=>{let Qe=W[ve];Qe!==void 0&&this.#H(V.backing,te.name,Qe)})}else{this.#G(t,f,k,x,v);let W=await this.#W(l,p,i,C,r?.bidirectionalRows!==void 0);I=W.recipes,U=W.generation}this.#s=I,this.#a={hit:u!==void 0,cachedPlans:this.#e.prepared.size},r!==void 0&&(vy(U,r.context[B].allowedRows,d,r.queryLength),r.context[B].writeLengths(d,r.queryLength,r.chained,r.bidirectionalRows));let ee=W=>{W.writesState&&g===void 0&&(g=s.submitCount)};if(A===void 0){let W=Sy(I,this.#e.transientLimits),V=W.regions.map(Qe=>k.allocRegion(Qe)),te=S_(I,{device:h,plan:W,regions:V,inputs:x},m);P=te.values,k.recordTransients({reuseCount:W.sharedSlots,transientBytes:WM(W),peakTransientBytes:W.peakLiveBytes});let ve=_y(I,te.groups,s,c===void 0?void 0:{groups:te.groups,encoding:c.encoding,onStep:ee});ve!==void 0&&await ve}else{let W=_y(I,A.groups,s,c===void 0?void 0:{groups:this.#z(c,A,I),encoding:c.encoding,onStep:ee});W!==void 0&&await W}b?(M=this.#X(this.#Y(A,P),f,k,(W,V,te,ve)=>s.copyBuffer(W,V,ve,0,te)),s.submitPending()):await s.flush();let he=ze(h,b?"run encoding and readback":"run encoding");O=!0;let ye=await he.catch(W=>{throw G=!0,W});if(ye!==void 0)throw G=!0,ye}catch(I){throw s.discard(),O||(G=await qe(h)),I}_=M===void 0?await this.#ie(this.#Y(A,P),f,k):await this.#se(M),this.#t=k.stats,this.#r=this.#i.paramsStats}catch(O){throw await k.destroy().catch(()=>{}),this.#D(C),(G||o.destroyRequested||o.lost!==void 0)&&this.#U(C),this.#N(),O}finally{zM(v)}return await k.destroy(),this.#N(),_});try{let _=await S();if(r!==void 0){let A=r.context[B];A.borrowing||(r.commit==="deferred"?A.defer(d,r.queryLength,r.chained):A.advance(d,r.queryLength))}return _}catch(_){throw this.#v(r,g,_),_}}#v(t,n,r){t===void 0||n===void 0||this.#e.scheduler.submitCount!==n&&t.context[B].poison(`A run that submitted state-changing dispatches failed (${r instanceof Error?`${r.name}: ${r.message}`:String(r)})`)}#G(t,n,r,o,a){for(let s of this.#e.graph.inputs){let i=t.values.get(s.name);o.set(s.name,this.#re(s.name,i,n,r,a))}}async#$(t,n,r,o){let{graph:a,scheduler:s}=this.#e;n.batch[B].join(s);let i=n.generation;if(i!==void 0&&!this.#l.has(i.context))throw new w("The enqueue's GenerationContext is not in this Session's live set");let{stateShapes:d,pastLength:c,face:l,preparedKey:u,prepared:p,derived:f,shapes:m}=this.#R(i,t,n.bindings??{}),g,{residentInputs:y}=t,h;try{let b,k;if("recipes"in f)b=f.recipes,k=f.generation;else{let A=await this.#W(u,f,d,o,i?.bidirectionalRows!==void 0);b=A.recipes,k=A.generation}let x=a.inputs.map(A=>this.#q(A.name,t.values.get(A.name),m)),v=this.#_(n.copyOutputs,m),S=this.#j(u,b,m,y);S.built&&o.backings.push({key:u,build:S.backing.build});let _=this.#P(v,S.backing);h=r===void 0?void 0:this.#oe(S.backing,m,y),h!==void 0&&n.batch[B].assertReadAtFinish(h.map(A=>A.source)),a.inputs.forEach((A,P)=>{let C=x[P];C!==void 0&&this.#H(S.backing,A.name,C)}),this.#s=b,this.#a={hit:p!==void 0,cachedPlans:this.#e.prepared.size},i!==void 0&&(vy(k,i.context[B].allowedRows,c,i.queryLength),i.context[B].writeLengths(c,i.queryLength,i.chained,i.bidirectionalRows)),A_(b,S.backing.groups,s,l===void 0?void 0:{groups:this.#z(l,S.backing,b),encoding:l.encoding,onStep:A=>{A.writesState&&g===void 0&&(g=s.submitCount)}});for(let A of _)s.copyBuffer(A.source.buffer,A.source.offset??0,A.target,0,A.size);s.submitPending()}catch(b){throw s.discard(),this.#v(i,g,b),this.#D(o),this.#N(),b}try{if(this.#N(),this.#r=this.#i.paramsStats,r!==void 0&&h!==void 0){let b=h;n.batch[B].readAtFinish(b.map(k=>k.source)).then(k=>{try{r.resolve(this.#ae(b,k))}catch(x){r.reject(x)}},k=>r.reject(k))}}catch(b){throw this.#v(i,g,b),b}if(i!==void 0)return{complete:()=>{let b=i.context[B];b.borrowing||(i.commit==="deferred"?b.defer(c,i.queryLength,i.chained):b.advance(c,i.queryLength))},fail:b=>this.#v(i,g,b)}}#_(t,n){return t===void 0?[]:Object.entries(t).map(([r,o])=>{if(!this.#e.outputNames.has(r))throw new w(`copyOutputs '${r}' is not a graph output ([${[...this.#e.outputNames].join(", ")}])`);cb(o,this.#e.gpu,`copyOutputs '${r}'`);let a=Yc(n,r),s=k6(L(a));if(o.byteLength!==s)throw new w(`copyOutputs '${r}': resident tensor '${o.label}' has ${o.byteLength} bytes, but shape [${a.join(",")}] needs ${s} bytes`);return{name:r,target:o,size:s}})}#P(t,n){return t.map(r=>{let o=n.outputs.get(r.name);if(o===void 0)throw new w(`copyOutputs '${r.name}': not a node output (a value that is an initializer used directly as a graph output cannot be copied \u2014 it does not change between executions)`);let a=r.target[B].buffer;if(o.buffer===a)throw new w(`copyOutputs '${r.name}': source and destination are the same buffer (resident tensor '${r.target.label}') \u2014 the graph output is an alias of that resident input (reshape / identity expand), so the copy would be a self-copy (a configuration that computes nothing)`);return{source:o,target:a,size:r.size}})}#I(t,n){let r=Fs(this.#e.graph,t,n),o=x0(r.nodes,this.#e.residentWeights,this.#e.requestedSeats.linearCompute);if(o!==void 0)throw new w(o);let{maxStorageBufferBindingSize:a,maxComputeWorkgroupsPerDimension:s}=this.#e.gpu.limits,i=Ap(r.nodes,ti({rules:this.#e.fusionRules,knobs:this.#e,useCounts:this.#e.useCounts,outputNames:this.#e.outputNames,limits:{maxStorageBufferBindingSize:a,maxComputeWorkgroupsPerDimension:s},attentionDevice:this.#e.attentionDevice,linearGemv:this.#e.geometryProfile.linearGemv,residentWeights:this.#e.residentWeights,sharedOrPooledWeights:ei(this.#e.residency,this.#e.expertPool?.layers)}));return{shapes:r.shapes,fusions:i.counts,steps:i.steps}}#C(t,n,r){let o=this.#e.graph,a=Xd(o),s=o.symbols.filter(c=>!a.has(c)).map(c=>t[c]).join(","),i=n.size===0?"":`|${o.inputs.map(c=>{let l=n.get(c.name);return l===void 0?"t":`r${l[B].id}`}).join(",")}`;if(r===void 0)return`${s}${i}`;let d=Object.keys(o.states).map(c=>(r.get(c)??[]).join("x")).join(";");return`${s}${i}#${d}`}#E(t){let n=this.#e.prepared.get(t);if(n!==void 0)return this.#e.prepared.delete(t),this.#e.prepared.set(t,n),n}#L(t,n){if(this.#e.prepared.set(t,n),this.#e.prepared.size>KM){let r=this.#e.prepared.keys().next().value;r!==void 0&&(this.#e.prepared.delete(r),this.#M(r))}}async#W(t,n,r,o,a){let s;try{s=await this.#i.buildRecipes(n.steps,r,a)}finally{o.params.push(...this.#i.addedParams)}let i={shapes:n.shapes,recipes:s.recipes,fusions:n.fusions,generation:s.generation};return this.#L(t,i),o.prepared.push({key:t,plan:i}),i}#D(t){for(let{key:n,build:r}of t.backings)this.#o.get(n)?.build===r&&this.#M(n)}#U(t){this.#i.forgetParams(t.params);for(let{key:n,plan:r}of t.prepared)this.#e.prepared.get(n)===r&&(this.#e.prepared.delete(n),this.#M(n))}#ee(t,n){n==="gpu"&&(this.#D(t),this.#U(t),this.#c.length!==0&&this.#S(()=>(this.#N(),Promise.resolve())))}#j(t,n,r,o){let a=this.#o.get(t);if(a!==void 0)return this.#o.delete(t),this.#o.set(t,a),{backing:a,built:!1};let s=this.#e.graph,i=this.#e.gpu.device,d=Sy(n,this.#e.transientLimits),c=new Map(s.inputs.filter(m=>!o.has(m.name)).map(m=>[m.name,Math.max(4,L(Yc(r,m.name))*4)])),l=[...c.values()].reduce((m,g)=>m+g,0);this.#ne(d.totalBytes+l);let u=[],p=[],f=[];try{for(let x of d.regions)u.push(i.createBuffer({size:x,usage:yo}));let m=new Map(s.inputs.map(x=>{let v=o.get(x.name);if(v!==void 0)return[x.name,v[B].buffer];let S=c.get(x.name);if(S===void 0)throw new w(`No size in the table for input '${x.name}' (broken bookkeeping)`);let _=i.createBuffer({size:S,usage:gf});return p.push(_),[x.name,_]})),g=v_(n,{device:i,plan:d,regions:u,inputs:m}),y=new Map;for(let x of s.outputs){let v=g.values.get(x);v!==void 0&&y.set(x,v)}let h=[...o.values()];for(let x of h)x[B].retainBaked(),f.push(x);let b=this.#d+1,k={key:t,build:b,bytes:d.totalBytes,inputBytes:l,inputs:m,residents:h,groups:g.groups,plan:d,regions:u,outputs:y,owned:new Set([...u,...p])};return this.#o.set(t,k),this.#d=b,{backing:k,built:!0}}catch(m){for(let g of u)this.#c.push(g);for(let g of p)this.#c.push(g);for(let g of f)g[B].releaseBaked();throw m}}#z(t,n,r){let o=t.context[B],a=o.bakedGroups(n.build);if(a!==void 0)return a;let s=x_(r,{device:this.#e.gpu.device,plan:n.plan,regions:n.regions,inputs:n.inputs,generation:t.encoding});return o.setBakedGroups(n.build,s),this.#g+=1,s}#M(t){let n=this.#o.get(t);if(n!==void 0){this.#o.delete(t);for(let r of n.owned)this.#c.push(r);for(let r of n.residents)r[B].releaseBaked();for(let r of this.#l)r[B].dropBakedGroups(n.build)}}#te(){for(let t of[...this.#o.keys()])this.#M(t)}#ne(t){let n=this.#e.planBackingBudgetBytes,r=[...this.#o.values()].reduce((o,a)=>o+a.bytes+a.inputBytes,0);for(let[o,a]of[...this.#o]){if(r+t<=n)break;this.#M(o),r-=a.bytes+a.inputBytes}}#N(){for(let t of this.#c)t.destroy();this.#c.length=0}#F(t){let n=this.#e.dtypes.get(t);if(n===void 0)throw new w(`Value '${t}' has no declared dtype`);return n}#q(t,n,r){if(n instanceof Cr){this.#V(t,n,r);return}return this.#K(t,n,r)}#K(t,n,r){if(n===void 0)throw new w(`Input '${t}' was not passed`);let o=this.#F(t),a=FM[o];if(n.dtype!==o||!(n.data instanceof a))throw new w(`Input '${t}': declared dtype '${o}' (${a.name}), but got '${n.dtype}' / ${n.data.constructor.name}`);let s=Yc(r,t),i=L(s);if(n.data.length!==i)throw new w(`Input '${t}': element count ${n.data.length} does not match shape [${s.join(",")}] (${i})`);return n.data}#V(t,n,r){cb(n,this.#e.gpu,`Input '${t}'`);let o=Yc(r,t),a=Math.max(4,L(o)*4);if(n.byteLength!==a)throw new w(`Input '${t}': resident tensor '${n.label}' has ${n.byteLength} bytes, but shape [${o.join(",")}] needs ${a} bytes`)}#re(t,n,r,o,a){if(n instanceof Cr)return this.#V(t,n,r),n[B].retainBound(),a.push(n),n[B].buffer;let s=this.#K(t,n,r),i=o.allocHostWritten(Math.max(4,s.length*4),gf);return s.length>0&&this.#e.gpu.device.queue.writeBuffer(i,0,s),i}#H(t,n,r){let o=t.inputs.get(n);if(o===void 0)throw new w(`Input '${n}' has no resident buffer`);r.length>0&&this.#e.gpu.device.queue.writeBuffer(o,0,r)}#Y(t,n){let r=t?.outputs??n;if(r===void 0)throw new w("The run's bindings have not been built");return r}#Q(t,n,r){let o=this.#e.weightBuffers.get(r),a=t.get(r)??(o===void 0?void 0:{buffer:o,readable:!0});if(a===void 0)throw new w(`Graph output '${r}' has no buffer`);if(!a.readable)throw new w(`Graph output '${r}' is not pinned and cannot be read back`);let s=Yc(n,r),i=L(s);return{shape:s,count:i,buffer:a.buffer,offset:a.offset??0,size:k6(i)}}#oe(t,n,r){return this.#e.graph.outputs.map(o=>{let{shape:a,count:s,buffer:i,offset:d,size:c}=this.#Q(t.outputs,n,o);for(let[l,u]of r)if(u[B].buffer===i)throw new w(`enqueueRead: output '${o}' is an alias of the resident input '${l}' (reshape / identity expand) \u2014 the readback runs at settlement, so writes before settlement would leak into the readback`);return{name:o,shape:a,count:s,source:{buffer:i,offset:d,size:c}}})}#ae(t,n){let r=Object.create(null);return t.forEach((o,a)=>{r[o.name]=y6(this.#F(o.name),o.shape,n[a],o.count)}),r}#X(t,n,r,o){let a=[];for(let s of this.#e.graph.outputs){let{shape:i,count:d,buffer:c,offset:l,size:u}=this.#Q(t,n,s),p=r.allocHostRead(u);a.push({name:s,shape:i,count:d,staging:p}),o(c,l,u,p)}return a}async#Z(t){await this.#e.gpu[B].raceDeviceLost(Promise.all(t.map(n=>n.staging.mapAsync(ut.READ))),"readback")}#J(t){let n=Object.create(null);for(let r of t){let o=r.staging.getMappedRange().slice(0);r.staging.unmap(),n[r.name]=y6(this.#F(r.name),r.shape,o,r.count)}return n}async#se(t){return await this.#Z(t),this.#e.scheduler.closeMeasurementWindowAfterFence(),this.#J(t)}async#ie(t,n,r){let o=this.#e.gpu.device;je(o);let a=!1;try{let s=o.createCommandEncoder(),i=this.#X(t,n,r,(l,u,p,f)=>s.copyBufferToBuffer(l,u,f,0,p));o.queue.submit([s.finish()]);let d=ze(o,"output readback");a=!0;let c=await d;if(c!==void 0)throw c;return await this.#Z(i),this.#J(i)}finally{a||await qe(o)}}},ub=class e{#e;#t;#n;constructor(t,n){Gu(n,Cd),Zu(n),this.#e=t,this.#t=n,this.#n=no(n)}static fromContainer(t,n){let r=t.graphs[n];if(r===void 0)throw new w(`The container has no graph '${n}' (it has ${Object.keys(t.graphs).join(" / ")})`);return new e({opened:t,graphName:n},jk(r,n))}get graph(){return this.#t}estimate(t={}){return Fy(this.#t,this.#n,t)}async createContainerSession(t,n={}){let r=this.#e;return await lb.build(t,this.#t,this.#n,YM(r.opened,r.graphName),n,{supplies:r.opened.graphs[r.graphName].supplies,ranges:r.opened.ranges})}},VM=2,HM=(e,t)=>{let n=new Map,r=0,o=0,a=!1,s=i=>{for(;!a&&r<=i&&r<t.length;){let d;try{d=e(t[r])}catch(c){d=Promise.reject(c)}d.catch(()=>{}),n.set(r,d),r+=1}};return{take:i=>{if(a)throw new w(`block '${i}' was taken after the supply was closed`);if(t[o]!==i)throw new w(`supply order broken: read ${o} is block '${t[o]}', but '${i}' was taken`);let d=o;o+=1,s(d+VM);let c=n.get(d);if(n.delete(d),c===void 0)throw new w(`block '${i}' was never read`);return c},close:async()=>{a=!0;let i=[...n.values()];n.clear(),await Promise.allSettled(i)}}},YM=async function*(e,t){let n=e.graphs[t];if(n===void 0)throw new w(`The container has no graph '${t}'`);let r=new Map;for(let[d,c]of n.supplies)c.blocks.forEach((l,u)=>{let p=r.get(l.part)??[];p.push({name:d,supply:c,index:u}),r.set(l.part,p)});let o=[...r.keys()].sort((d,c)=>d-c),a=[];for(let d of o)for(let{supply:c,index:l}of r.get(d)??[])a.push(c.blocks[l].id),l===0&&c.scale!==void 0&&a.push(c.scale.id);let s=HM(d=>e.readBlock(d),a),i=async function*(d){for(let{name:c,supply:l,index:u}of r.get(d)??[]){let p=l.blocks[u],f=`graph '${t}' initializer '${c}'`,m=(await s.take(p.id)).subarray(0,p.payloadBytes);l.encoding.codec==="ternary"&&zk(m,f);let g;if(u===0&&l.scale!==void 0){let h=n.declaration.values[c].shape.map(Number);g={bytes:(await s.take(l.scale.id)).subarray(0,l.scale.payloadBytes),shape:po(h,l.encoding.rowAxis??0,l.encoding.groupSize??1)}}let y=l.blocks.length===1?void 0:{rowOffset:p.rows[0],rows:p.rows[1]-p.rows[0],first:u===0,last:u===l.blocks.length-1};yield{name:c,payload:m,...g===void 0?{}:{scale:g},...y===void 0?{}:{piece:y}}}};try{for(let d of o)yield{origin:`part ${d}`,items:i(d)}}finally{await s.close()}},Xc=(e,t)=>ub.fromContainer(e,t);var QM=128,Zc=e=>typeof e=="number"?e:void 0,Jc=e=>typeof e=="number"?[e]:Array.from({length:QM},(t,n)=>n+1),XM=()=>[_a.linearGemv,...Yi.map(e=>yu(e).linearGemv)],ZM=(e,t)=>new Map([...e].map(([n,r])=>{if(r.seat!=="shared")return[n,r];let o=t?.get(n);if(o===void 0||o.seat==="shared")throw new w(`initializer '${n}' is borrowed (shared), and ${o===void 0?"no lender graph declares it":"the lender graph borrows it too"} (pass the graph that owns it)`);return[n,o]})),hf=(e,t)=>e.inputs.find(r=>r.name===t)??e.values[t],R6=(e,t)=>`[${hf(e,t).shape.join(",")}]`,pb=e=>e.nodes.filter(t=>t.op===Aa).map(t=>{let n=`nodes (${t.op})`,r=d=>R6(e,d),o=Object.keys(t.states).length===0,a=hf(e,t.ins[0]).shape,s=o?hf(e,t.ins[1]).shape:void 0,i=!o&&fn(t.attrs,n);return{where:o?`attention ${t.ins.slice(0,3).map(r).join(" \xD7 ")}`:i?`attention (readonly) ${r(t.ins[0])}`:`attention (states) ${r(t.ins[0])} \xD7 ${r(t.ins[1])}`,form:o?"fused":i?"readonly":"states",heads:a[1],kvHeads:s?.[1],depth:a[3],cols:s?.[2],mask:o&&t.ins.length>=4,band:o&&Hn(t.attrs,n)!==void 0}}),JM=(e,t,n)=>{let r=m=>hf(e,m),o=ZM(t,n===void 0?void 0:no(n)),a=xc(o),s=m=>{let g=a.get(m);return g===void 0||g.storage==="i4f16"?"f32":g.storage},i=m=>{let g=a.get(m);return g?.storage==="i4"?g.groupSize:void 0},d=m=>R6(e,m),c=n===void 0?new Set:Qd(n),l=Qd(e),u=m=>t.get(m)?.seat==="shared"?c.has(m):l.has(m),p=[],f=0;for(let m of e.nodes)if(m.op===At){let[g,y]=r(m.ins[1]).shape.map(Number);p.push({operands:`${d(m.ins[0])} \xD7 ${d(m.ins[1])}`,weight:{weightStorage:s(m.ins[1]),groupSize:i(m.ins[1]),n:g,k:y}})}else if(m.op===zr){let g=m.ins[1];u(g)&&s(g)==="i8"&&(f+=1)}return{graph:e,residency:t,classes:o,linears:p,attentions:pb(e),conv3dW8a8:f}},el=e=>e.find(t=>t!==void 0),Ha=(e,t,n,r)=>({key:e,value:t,places:n,...r===void 0?{}:{refusal:r}}),eL=(e,t)=>{let n=el(e.linears.map(o=>Ws(o.operands,o.weight,t))),r=e.linears.filter(({weight:o})=>t==="a8"?Hd(t,o.weightStorage,o.k):Kn(o.weightStorage)).length;return Ha("linearCompute",t,r,n)},P6=(e,t)=>el(e.attentions.map(n=>n.form==="fused"?void 0:Zs(n.where,n.form,t))),E6=(e,t,n)=>Jc(e).some(r=>Jc(t).some(o=>n(r,o))),tL={attentionCompute:"a8",attentionScoreStorage:"f32"},nL=(e,t)=>{let n=e.attentions.filter(a=>a.form==="fused"),r=t==="f16"?n.length:n.filter(a=>E6(a.depth,a.cols,(s,i)=>rp(s)||op(i))).length,o=t!=="a8"?void 0:el(n.map(a=>{let s=Zc(a.depth),i=Zc(a.cols);return vc(a.where,{heads:Zc(a.heads),kvHeads:Zc(a.kvHeads),depth:s,cols:i},{i8a8:!0,mask:a.mask,band:a.band,route:Ko(tL,s??0,i??0,qs)})}));return Ha("attentionCompute",t,r,el([P6(e,{attentionCompute:t,attentionScoreStorage:"f32"}),o]))},rL=(e,t)=>{let n=t==="f16"?eu:ac,r=e.attentions.filter(o=>o.form==="fused"&&E6(o.depth,o.cols,n)).length;return Ha("attentionScoreStorage",t,r,P6(e,{attentionCompute:"f32",attentionScoreStorage:t}))},oL=e=>{let t=za(e.graph),n=Object.entries(e.graph.states).filter(([o,a])=>!a.external&&Rn("f16",t.has(o))==="f16"),r=el(n.map(([o,a])=>{let s=Zc(a.shape[a.shape.length-1]);return s===void 0?void 0:ug(`state '${o}'`,s,"f16")}));return Ha("fullStateStorage","f16",n.length,r)},aL=e=>{let t=new Set(e.symbols),n=new Map;for(let r of e.nodes){if(r.op!==At)continue;let o=(e.inputs.find(s=>s.name===r.ins[0])??e.values[r.ins[0]]).shape,a=o[o.length-1];typeof a=="string"&&t.has(a)&&!n.has(a)&&n.set(a,Number(e.values[r.ins[1]].shape[1]))}return Array.from({length:va},(r,o)=>Object.fromEntries(e.symbols.map(a=>[a,n.get(a)??o+1])))},sL={maxStorageBufferBindingSize:Xo.maxStorageBufferBindingSize,maxComputeWorkgroupsPerDimension:Number.MAX_SAFE_INTEGER},O6=()=>({plans:new WeakMap,pairings:new WeakMap}),di=(e,t,n)=>{let r=e.get(t);if(r!==void 0)return r;let o=n();return e.set(t,o),o},iL={packedStaticQuantize:({packedStaticQuantize:e})=>String(e),integerGemv:({integerGemv:e})=>String(e),linearGemvPlanes:({linearGemvPlanes:e})=>String(e),linearGemvReduce:({linearGemvReduce:e})=>e,linearCompute:({linearCompute:e})=>e,attentionCompute:({attentionCompute:e})=>e,attentionScoreStorage:({attentionScoreStorage:e})=>e,rmsNormReduce:({rmsNormReduce:e})=>e,rowBlockSplit:({rowBlockSplit:e})=>String(e),disabledFusionRules:({disabledFusionRules:e})=>e===void 0||e==="all"?String(e):JSON.stringify([...e].sort()),attentionRowBlockMaxBytes:({attentionRowBlockMaxBytes:e})=>String(e)},dL=e=>Object.entries(iL).map(([t,n])=>`${t}=${n(e)}`).join(";"),cL=(e,t,n,r)=>di(di(e.plans,t,()=>new Map),n,()=>{try{let o=new Map(Object.entries(t.states).map(([a,s])=>[a,Yd(s.shape,r)]));return{nodes:Fs(t,r,o).nodes}}catch(o){if(!(o instanceof w||o instanceof R))throw o;return{refusal:`the packed pairing cannot be judged: the graph cannot be planned at ${JSON.stringify(r)} (${o.message})`}}}),lL=(e,t,n,r)=>{let{graph:o}=e;if(!o.nodes.some(d=>d.op===Nn))return{pairs:0,integerLinears:0};let a=Ys(void 0),s={...Js(n,a),attentionCompute:"f32",attentionScoreStorage:"f32"},i=di(di(r.pairings,o,()=>new Map),e.residency,()=>new Map);return di(di(i,t,()=>new Map),dL(s),()=>{let d=Ds(o),c=new Set(o.outputs),l=xc(e.classes),u=ei(e.residency,void 0),p=new Set,f=new Set;for(let m of XM()){let g=ti({rules:a,knobs:s,useCounts:d,outputNames:c,limits:sL,linearGemv:m,residentWeights:l,sharedOrPooledWeights:u});for(let[y,h]of aL(o).entries()){let b=cL(r,o,y,h);if("refusal"in b)return{pairs:0,integerLinears:0,refusal:b.refusal};let{nodes:k}=b,x=n_(k,g);for(let v of x.keys())p.add(v);for(let v of k){let S=v.node.ins[0];x.has(S)&&py(v,S,g)==="integer-gemv"&&f.add(v.node)}}}return{pairs:p.size,integerLinears:f.size}})},B6=(e,t,n,r,o)=>{let a=hn(n),s=JM(e,t,r),i=[];if(a.linearCompute!=="f32"&&i.push(eL(s,a.linearCompute)),a.convCompute!=="f32"&&i.push(Ha("convCompute",a.convCompute,s.conv3dW8a8,void 0)),a.attentionCompute!=="f32"&&i.push(nL(s,a.attentionCompute)),a.attentionScoreStorage!=="f32"&&i.push(rL(s,a.attentionScoreStorage)),a.fullStateStorage!=="f32"&&i.push(oL(s)),n.packedStaticQuantize===!0||n.integerGemv===!0){let{pairs:d,integerLinears:c,refusal:l}=lL(s,r,n,o);n.packedStaticQuantize===!0&&i.push(Ha("packedStaticQuantize",!0,d,l)),n.integerGemv===!0&&i.push(Ha("integerGemv",!0,c,l))}return i},fb=(e,t,n,r)=>B6(e,t,n,r,O6()),mb=()=>{let e=O6();return(t,n,r,o)=>B6(t,n,r,o,e)};var C6=["sg32","wg","three-dispatch"],uL=(e,t,n)=>{let r=js(ab(n),{}),o={...r,subgroups:!0},a=new Map,s=new Map,i=!1;for(let c of pb(e)){if(c.form!=="fused")continue;let l=new Set;for(let u of Jc(c.depth))for(let p of Jc(c.cols)){let f=zs(t,u,p,r),m=f.route.online??(f.onlineFallback==="device"?"three-dispatch":void 0);if(m===void 0)continue;!i&&zs(t,u,p,o).route.online==="sg32"&&(i=!0);let g=`${u}:${m}`;l.has(g)||(l.add(g),s.set(g,{depth:u,runs:m}),a.set(g,(a.get(g)??0)+1))}}return{runs:[...s].map(([c,{depth:l,runs:u}])=>({depth:l,count:a.get(c)??0,runs:u,...u==="three-dispatch"?{message:fp(l,r,n.features.includes("subgroups"))}:{}})).toSorted((c,l)=>c.depth-l.depth||C6.indexOf(c.runs)-C6.indexOf(l.runs)),subgroupForm:i}},gb=(e,t,n)=>{let{options:r,switches:o}=Vc(t,n),a=hn(r),s=uL(e,a,n),i=uf(a.linearCompute,a.convCompute,a.attentionCompute,new Set)!==void 0,d=ab(n),c=Gs(d.wgslLanguageFeatures),l=[...s.subgroupForm?[{feature:"subgroups",present:js(d,{}).subgroups}]:[],...i?[{feature:Ud,present:c}]:[]];return{options:r,switches:o,onlineAttention:s.runs,features:l,attentionCanary:lf(t[to],hn(t).attentionCompute,c)}};var yf={models:[],quants:[],dtypes:{}},ht=class extends Error{available;constructor(t,n={}){super(t,{cause:n.cause}),this.name="HubError",this.available=n.available??yf}},Zt=class extends ht{constructor(t,n={}){super(t,n),this.name="ManifestFormatError"}},yn=class extends ht{constructor(t,n={}){super(t,n),this.name="ManifestReferenceError"}},tl=class extends ht{path;constructor(t,n){super(t,n),this.name="ManifestPathError",this.path=n.path}},nl=class extends ht{repo;revisionSha;path;expected;actual;source;constructor(t,n){super(t,n),this.name="IntegrityError",n.repo!==void 0&&(this.repo=n.repo),n.revisionSha!==void 0&&(this.revisionSha=n.revisionSha),this.path=n.path,this.expected=n.expected,this.actual=n.actual,this.source=n.source}},Ya=class extends ht{repo;revisionSha;path;constructor(t,n){super(t,n),this.name="HubFetchError",n.repo!==void 0&&(this.repo=n.repo),n.revisionSha!==void 0&&(this.revisionSha=n.revisionSha),n.path!==void 0&&(this.path=n.path)}};var rr="karume.json",ol=1024*1024,z6=32,q6=32,pL=32,K6=32,T6=256*1024,I6=64,N6=16*2**30,G6=1024,M6=1024*2**20,L6=32*2**20,D6=24,F6="e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",ci=6,fL=64,mL=200,V6=/^[0-9a-f]{64}$/,gL=/^[A-Za-z0-9._-]+$/,hL=/^karume\/([1-9][0-9]*)$/,yL=/^([A-Za-z0-9_-]+)\/([1-9][0-9]*)$/,bL=/^[0-9a-f]{40}$/,wL=/^[A-Za-z0-9_-][A-Za-z0-9._-]*$/,kL=["__proto__","constructor","prototype"],$L=["format","generator","defaultModel","models","nameMap"],vL=["path","size","sha256"],SL=["pipeline","weights","assets","quants","defaultQuant","pipelineConfig"],xL=["container"],_L=["descriptor","parts"],AL=["graph","model"],RL=["length","sha256"],PL=["path","size","sha256","repo","revision"],EL=["weights","session","gpuFeatures","label","description","requiredLimits"],OL=["shaderF16"],BL=["f32","a8","f16"],CL=["f32","a8"],TL=["f32","f16","a8"],IL=["f32","f16","none"],NL=["exact","reorder"],GL={linear:!0,attention:!0,rms_norm:!0},ML={numerics:!0,linearCompute:!0,convCompute:!0,attentionCompute:!0,attentionScoreStorage:!0,packedStaticQuantize:!0,integerGemv:!0},LL=["maxBufferSize","maxStorageBufferBindingSize","maxUniformBufferBindingSize","maxStorageBuffersPerShaderStage","maxUniformBuffersPerShaderStage","maxComputeWorkgroupStorageSize","maxComputeInvocationsPerWorkgroup","maxComputeWorkgroupSizeX","maxComputeWorkgroupSizeY","maxComputeWorkgroupSizeZ","maxComputeWorkgroupsPerDimension"],ea=e=>e.repo===void 0||e.revision===void 0?void 0:{repo:e.repo,revision:e.revision},Et=e=>{let t=ea(e);return t===void 0?e.path:`${t.repo}@${t.revision}/${e.path}`},Ee=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),H6=({available:e,truncated:t})=>{let n=t?" (available labels <available>: tables above their size limit were cut off at the limit count)":"";return{format:(r,o)=>new Zt(r+n,{available:e,cause:o}),reference:r=>new yn(r+n,{available:e}),path:(r,o)=>new tl(r+n,{available:e,path:o})}},yb=(e,t,n)=>{if(n>I6)throw new Zt(`${t}: nesting exceeds the limit of ${I6} levels`);if(Array.isArray(e)){e.forEach((r,o)=>yb(r,`${t}[${o}]`,n+1));return}if(Ee(e))for(let r of Object.keys(e)){if(kL.includes(r))throw new Zt(`${t}: forbidden key '${r}' found`);yb(e[r],`${t}.${r}`,n+1)}},Y6=(e,t)=>{let n=e.models;if(!Ee(n))return{available:yf,truncated:!1};let r=hb(n,z6),o=t===void 0?void 0:n[t];if(!Ee(o))return{available:{models:r.keys,quants:[],dtypes:{}},truncated:r.truncated};let a=o.quants,s=hb(Ee(a)?a:{},K6),i=o.weights,d=Ee(i)?i:{},c=hb(d,q6),l=Object.fromEntries(c.keys.flatMap(u=>{let p=d[u];return Ee(p)?[[u,Object.keys(p)]]:[]}));return{available:{models:r.keys,quants:s.keys,dtypes:l},truncated:r.truncated||s.truncated||c.truncated}},hb=(e,t)=>{let n=Object.keys(e);return{keys:n.slice(0,t),truncated:n.length>t}},Jt=(e,t,n,r)=>{for(let o of Object.keys(t))if(!n.includes(o))throw e.reference(`${r}: unknown key '${o}' (allowed: ${n.join(" / ")})`)},DL=(e,t,n)=>{for(let r of t.split("/")){if(r==="")throw e.path(`${n}: path '${t}' has an empty segment (leading / trailing / consecutive slash)`,t);if(r.startsWith("."))throw e.path(`${n}: path '${t}' has a segment with a leading dot '${r}'`,t);if(!gL.test(r))throw e.path(`${n}: path '${t}' segment '${r}' does not match the allowed characters [A-Za-z0-9._-]`,t)}},bb=e=>{let t=e.split("/");return t.length===2&&t.every(n=>wL.test(n))},FL=(e,t,n)=>{if(!bb(t))throw e.format(`${n}.repo: not the 2 segments of 'owner/name' / does not match the allowed characters [A-Za-z0-9._-] (no leading dot): '${t}'`)},WL=(e,t,n,r)=>{let o=Object.hasOwn(t,"repo"),a=Object.hasOwn(t,"revision");if(!o&&!a)return;if(o!==a)throw e.format(`${n}: a cross-repo reference writes both 'repo' and 'revision' together (expected both / actual ${o?"only 'repo'":"only 'revision'"})`);let s=t.repo,i=t.revision;if(typeof s!="string")throw e.format(`${n}.repo: not a string`);if(typeof i!="string")throw e.format(`${n}.revision: not a string`);if(FL(e,s,n),!bL.test(i))throw e.format(`${n}.revision: must be a 40-digit lowercase hex commit SHA (no branches, tags or short forms): '${i}'`);if(s===r)throw e.format(`${n}.repo: the cross-repo reference points at '${s}', the repo the manifest was loaded from (files of the own repo are referenced without 'repo' / 'revision')`);return{repo:s,revision:i}},wb=(e,t,n,r,{allowEmpty:o=!1}={})=>{if(!Ee(t))throw e.format(`${n}: file reference is not an object`);Jt(e,t,PL,n);let a=t.path,s=t.size,i=t.sha256;if(typeof a!="string")throw e.format(`${n}: 'path' missing / not a string`);if(typeof s!="number")throw e.format(`${n}: 'size' missing / not a number`);if(typeof i!="string")throw e.format(`${n}: 'sha256' missing / not a string`);if(!V6.test(i))throw e.format(`${n}: 'sha256' must be 64 lowercase hex digits: '${i}'`);let d=o?0:1;if(!Number.isSafeInteger(s)||s<d||s>N6)throw e.format(`${n}: 'size' must be a safe integer with ${d} <= size <= ${N6}: ${s}`);if(s===0&&i!==F6)throw e.format(`${n}: the 'sha256' of a reference with 'size' 0 must be the empty-string value ${F6}: '${i}'`);DL(e,a,n);let c=WL(e,t,n,r.ownRepo),l={path:a,size:s,sha256:i,...c},u=Et(l),p=r.seen.get(u);if(p!==void 0){if(p.size!==s||p.sha256!==i)throw e.reference(`${n}: the {size, sha256} of duplicate reference '${u}' disagree ({${p.size}, ${p.sha256}} and {${s}, ${i}})`);return p}return r.seen.set(u,l),l},W6=(e,t,n)=>{if(!Ee(t))throw e.format(`${n}: missing / not an object`);Jt(e,t,RL,n);let r=t.length,o=t.sha256;if(typeof r!="number")throw e.format(`${n}: 'length' missing / not a number`);if(!Number.isSafeInteger(r)||r<=0||r>L6)throw e.format(`${n}: 'length' must be a safe integer with 0 < length <= ${L6}: ${r}`);if(typeof o!="string")throw e.format(`${n}: 'sha256' missing / not a string`);if(!V6.test(o))throw e.format(`${n}: 'sha256' must be 64 lowercase hex digits: '${o}'`);return{length:r,sha256:o}},UL=(e,t,n,r)=>{if(!Array.isArray(t))throw e.format(`${n}: missing / not an array`);if(t.length<2)throw e.format(`${n}: ${t.length} entries (at least 2 are required: part 0 <descriptor> + part 1 <const> \u2014 container-v1 \xA78)`);if(t.length>G6)throw e.format(`${n}: ${t.length} entries exceed the limit of ${G6}`);return t.map((o,a)=>{let s=wb(e,o,`${n}[${a}]`,r,{allowEmpty:a>0});if(s.size>M6)throw e.format(`${n}[${a}]: part '${s.path}' is ${s.size} bytes and exceeds the limit of ${M6} (the part length ceiling \u2014 container-v1 \xA710)`);return s})},jL=(e,t,n,r)=>{if(!Ee(t))throw e.format(`${n}: missing / not an object`);Jt(e,t,_L,n);let o=t.descriptor;if(!Ee(o))throw e.format(`${n}.descriptor: missing / not an object`);Jt(e,o,AL,`${n}.descriptor`);let a=W6(e,o.graph,`${n}.descriptor.graph`),s=W6(e,o.model,`${n}.descriptor.model`),i=UL(e,t.parts,`${n}.parts`,r),d=D6+a.length+s.length;if(i[0].size!==d)throw e.format(`${n}.parts[0]: the size ${i[0].size} of part 0 differs from header ${D6} + graph descriptor ${a.length} + model descriptor ${s.length} = ${d} (container-v1 \xA78)`);let c=ea(i[0]);for(let[l,u]of i.entries()){let p=ea(u);if(!(c===void 0?p===void 0:p!==void 0&&p.repo===c.repo&&p.revision===c.revision))throw e.format(`${n}.parts[${l}]: cross-repo references are per container (part 0 is ${c===void 0?"own repo":`${c.repo}@${c.revision}`} / this part is ${p===void 0?"own repo":`${p.repo}@${p.revision}`})`)}return{descriptor:{graph:a,model:s},parts:i}},zL=(e,t,n,r)=>{if(!Ee(t))throw e.format(`${n}: dtype entry is not an object`);return Jt(e,t,xL,n),{container:jL(e,t.container,`${n}.container`,r)}},qL=(e,t,n,r)=>{if(!Ee(t))throw e.format(`${n}: weights entry is not an object`);let o=Object.keys(t);if(o.length===0)throw e.format(`${n}: empty (at least one dtype label is required \u2014 dtype keys are mandatory)`);return Object.fromEntries(o.map(a=>[a,zL(e,t[a],`${n}.${a}`,r)]))},rl=(e,t,n,r,o)=>{if(!Object.hasOwn(t,n))return;let a=t[n];if(typeof a!="string")throw e.format(`${o}.${n}: not a string`);let s=r.find(i=>i===a);if(s===void 0)throw e.reference(`${o}.${n}: unknown value '${a}' (allowed: ${r.join(" / ")})`);return s},U6=(e,t,n,r)=>{if(!Object.hasOwn(t,n))return;let o=t[n];if(typeof o!="boolean")throw e.format(`${r}.${n}: not a boolean`);return o},bf=(e,t,n,r)=>rl(e,t,n,NL,r),KL=(e,t,n)=>{if(t===void 0)return;let r=`${n}.numerics`;if(!Ee(t))throw e.format(`${r}: not an object`);Jt(e,t,["level","ops"],r);let o=bf(e,t,"level",r),a=t.ops;if(a===void 0)return o===void 0?{}:{level:o};if(!Ee(a))throw e.format(`${r}.ops: not an object`);Jt(e,a,Object.keys(GL),`${r}.ops`);let s=bf(e,a,"linear",`${r}.ops`),i=bf(e,a,"attention",`${r}.ops`),d=bf(e,a,"rms_norm",`${r}.ops`);return{...o===void 0?{}:{level:o},ops:{...s===void 0?{}:{linear:s},...i===void 0?{}:{attention:i},...d===void 0?{}:{rms_norm:d}}}},VL=(e,t,n)=>{if(t===void 0)return{};if(!Ee(t))throw e.format(`${n}.session: not an object`);Jt(e,t,Object.keys(ML),`${n}.session`);let r=`${n}.session`,o=rl(e,t,"linearCompute",BL,r),a=rl(e,t,"convCompute",CL,r),s=rl(e,t,"attentionCompute",TL,r),i=rl(e,t,"attentionScoreStorage",IL,r),d=KL(e,t.numerics,r),c=U6(e,t,"packedStaticQuantize",r),l=U6(e,t,"integerGemv",r);return{...d===void 0?{}:{numerics:d},...o===void 0?{}:{linearCompute:o},...a===void 0?{}:{convCompute:a},...s===void 0?{}:{attentionCompute:s},...i===void 0?{}:{attentionScoreStorage:i},...c===void 0?{}:{packedStaticQuantize:c},...l===void 0?{}:{integerGemv:l}}},HL=(e,t,n)=>{if(t===void 0)return;if(!Ee(t))throw e.format(`${n}.gpuFeatures: not an object`);if(Jt(e,t,OL,`${n}.gpuFeatures`),!Object.hasOwn(t,"shaderF16"))return{};let r=t.shaderF16;if(typeof r!="boolean")throw e.format(`${n}.gpuFeatures.shaderF16: not a boolean`);return{shaderF16:r}},YL=(e,t,n,r)=>{if(!Ee(t))throw e.format(`${n}.weights: missing / not an object`);let o={};for(let a of Object.keys(t)){if(!Object.hasOwn(r,a))throw e.reference(`${n}.weights: unknown weights '${a}' (available: ${Object.keys(r).join(" / ")})`);let s=t[a];if(typeof s!="string")throw e.format(`${n}.weights.${a}: dtype label is not a string`);let i=r[a];if(!Object.hasOwn(i,s))throw e.reference(`${n}.weights: '${a}' has no dtype '${s}' (available: ${Object.keys(i).join(" / ")})`);o={...o,[a]:s}}for(let a of Object.keys(r))if(!Object.hasOwn(o,a))throw e.reference(`${n}.weights: '${a}' has no dtype assigned (a complete mapping is required)`);return o},j6=(e,t,n,r,o)=>{if(t===void 0)return;if(typeof t!="string")throw e.format(`${o}.${n}: expected string / actual ${typeof t}`);let a=Array.from(t).length;if(a>r)throw e.format(`${o}.${n}: expected at most ${r} characters / actual ${a} characters`);return t},QL=(e,t,n)=>{if(t===void 0)return;let r=`${n}.requiredLimits`;if(!Ee(t))throw e.format(`${r}: not an object`);Jt(e,t,LL,r);let o={};for(let a of Object.keys(t)){let s=t[a];if(typeof s!="number"||!Number.isSafeInteger(s)||s<=0)throw e.format(`${r}.${a}: expected positive safe integer / actual ${JSON.stringify(s)??typeof s}`);o={...o,[a]:s}}return o},XL=(e,t,n,r)=>{if(!Ee(t))throw e.format(`${n}: quant is not an object`);Jt(e,t,EL,n);let o=YL(e,t.weights,n,r),a=VL(e,t.session,n),s=HL(e,t.gpuFeatures,n),i=j6(e,t.label,"label",fL,n),d=j6(e,t.description,"description",mL,n),c=QL(e,t.requiredLimits,n);return{weights:o,session:a,...s===void 0?{}:{gpuFeatures:s},...i===void 0?{}:{label:i},...d===void 0?{}:{description:d},...c===void 0?{}:{requiredLimits:c}}},ZL=(e,t,n)=>{if(typeof t!="string")throw e.format(`${n}.pipeline: missing / not a string`);let r=yL.exec(t);if(r===null)throw e.format(`${n}.pipeline: not of the form '<name>/<major>': '${t}'`);let o=Number(r[2]);if(!Number.isSafeInteger(o))throw e.format(`${n}.pipeline: major is outside the safe integer range (at most ${Number.MAX_SAFE_INTEGER}): '${t}'`);return{name:r[1],major:o}},JL=(e,t)=>{if(typeof t!="string")throw e.format("format: missing / not a string");let n=hL.exec(t);if(n===null)throw e.format(`format: not 'karume/<major>' (mixed-up file): '${t}'`);let r=Number(n[1]);if(r<ci){let o=r===ci-1?"the exporter's upgrade command (`karume upgrade <repository directory>`) writes in place of this one":"the exporter writes when it builds the distribution again";throw e.format(`format: unsupported major '${t}' \u2014 this version reads only karume/${ci} (there is no parser for older versions): the repository needs a karume/${ci} manifest, which ${o}, or use a version of @karume/hub that can read that manifest`)}if(r!==ci)throw e.format(`format: unsupported major '${t}' \u2014 this version reads only karume/${ci} (the manifest is newer): use a version of @karume/hub that can read that manifest`);return t},e5=(e,t,n)=>{if(t!==void 0)return Ee(t)&&Jt(e,t,vL,"nameMap"),wb(e,t,"nameMap",n)},t5=(e,t,n)=>{if(!Ee(t))throw e.format(`${n}.pipelineConfig: missing / not an object (write {} explicitly even when empty)`);let r=new TextEncoder().encode(JSON.stringify(t)).length;if(r>T6)throw e.format(`${n}.pipelineConfig: ${r} bytes exceed the limit of ${T6}`);return t},wf=(e,t,n,r,o,a=!1)=>{if(!Ee(t))throw e.format(`${n}: missing / not an object`);let s=Object.keys(t);if(s.length===0&&!a)throw e.format(`${n}: empty (at least one is required)`);if(s.length>r)throw e.format(`${n}: ${s.length} entries exceed the limit of ${r}`);let i={};for(let d of s)i={...i,[d]:o(d,t[d])};return i},n5=(e,t,n,r)=>{let o=Y6(e,t),{available:a}=o,s=H6(o),i=`models.${t}`;if(!Ee(n))throw s.format(`${i}: model entry is not an object`);Jt(s,n,SL,i);let d=ZL(s,n.pipeline,i),c=wf(s,n.weights,`${i}.weights`,q6,(f,m)=>qL(s,m,`${i}.weights.${f}`,r)),l=wf(s,n.assets,`${i}.assets`,pL,(f,m)=>wb(s,m,`${i}.assets.${f}`,r),!0),u=wf(s,n.quants,`${i}.quants`,K6,(f,m)=>XL(s,m,`${i}.quants.${f}`,c)),p=n.defaultQuant;if(typeof p!="string")throw s.format(`${i}.defaultQuant: missing / not a string`);if(!Object.hasOwn(u,p))throw s.reference(`${i}.defaultQuant: '${p}' is not in quants (available: ${Object.keys(u).join(" / ")})`);return{pipeline:d,weights:c,assets:l,quants:u,defaultQuant:p,pipelineConfig:t5(s,n.pipelineConfig,i),available:a}};var Q6=(e,t)=>{let n=new TextEncoder().encode(e).length;if(n>ol)throw new Zt(`manifest: ${n} bytes exceed the limit of ${ol}`,{available:yf});let r;try{r=JSON.parse(e)}catch(f){throw new Zt("manifest: cannot be read as JSON",{cause:f})}if(!Ee(r))throw new Zt("manifest: the top level is not an object");yb(r,"manifest",0);let o=Y6(r),{available:a}=o,s=H6(o),i=JL(s,r.format);Jt(s,r,$L,"manifest");let d=r.generator;if(typeof d!="string"||d==="")throw s.format("generator: missing / not a non-empty string");let c={seen:new Map,ownRepo:t},l=wf(s,r.models,"models",z6,(f,m)=>n5(r,f,m,c)),u=r.defaultModel;if(typeof u!="string")throw s.format("defaultModel: missing / not a string");if(!Object.hasOwn(l,u))throw s.reference(`defaultModel: '${u}' is not in models (available: ${Object.keys(l).join(" / ")})`);let p=e5(s,r.nameMap,c);return{format:i,generator:d,defaultModel:u,models:l,...p===void 0?{}:{nameMap:p},available:a}};var r5=(e,t)=>{let n=Object.keys(e.weights);if(t===void 0)return n;let r=new Set;for(let o of t){if(!Object.hasOwn(e.weights,o))throw new yn(`weights '${o}' is not in the manifest (available: ${n.join(" / ")})`,{available:e.available});if(r.has(o))throw new yn(`weights '${o}' was given twice (list the subset of weights to fetch without duplicates)`,{available:e.available});r.add(o)}return n.filter(o=>r.has(o))},o5=(e,t)=>{let n=t??e.defaultModel;if(!Object.hasOwn(e.models,n))throw new yn(`model '${n}' is not in the manifest (available: ${e.available.models.join(" / ")})`,{available:e.available});return{name:n,entry:e.models[n]}},li=(e,t={})=>{let{name:n,entry:r}=o5(e,t.model),o=t.quant??r.defaultQuant;if(!Object.hasOwn(r.quants,o))throw new yn(`quant '${o}' is not in the manifest (available: ${r.available.quants.join(" / ")})`,{available:r.available});let a=r.quants[o].weights,s={};for(let i of r5(r,t.weights))s={...s,[i]:r.weights[i][a[i]].container};return{model:n,quant:o,containers:s,assets:{...r.assets}}};var kf=e=>({...e.repo===void 0?{}:{repo:e.repo},...e.revisionSha===void 0?{}:{revisionSha:e.revisionSha}}),a5=(e,t)=>({label:`repo ${e} @ ${t}`,repo:e,revisionSha:t}),al=(e,t)=>{let n=e.manifest.available,r=o=>{let a=ea(o);return a===void 0?t:a5(a.repo,a.revision)};return{session:t.label,available:n,originOf:r,sizeViolation:o=>(a,s)=>{let i=r(o);return new nl(`${o.path}: byte count does not match the manifest's size (expected ${o.size} / actual ${a} \u2014 ${i.label})`,{...kf(i),path:o.path,expected:String(o.size),actual:String(a),source:s,available:n})},fetchFailure:(o,a,s)=>{let i=r(o);return new Ya(`${o.path}: ${a} failed (${i.label})`,{...kf(i),path:o.path,available:n,cause:s})}}},X6=(e,t)=>new Ya(`failed to resolve the revision (${e.label}). A mutable ref cannot start offline \u2014 passing a commit SHA as revision avoids the resolve request altogether`,{...kf(e),cause:t}),Z6=e=>t=>new Zt(`manifest: ${rr} exceeds the limit of ${ol} bytes (${t} bytes \u2014 ${e.label})`),J6=(e,t)=>new Ya(`${rr}: fetch failed (${e.label})`,{...kf(e),path:rr,cause:t});var e4=e=>{let t=0,n;return{admit:async r=>{for(;t>0&&t+r>e;)await new Promise(o=>{n=o});t+=r},release:r=>{t-=r;let o=n;n=void 0,o?.()}}};var s5=(e,t)=>{let n=e.get(t);if(n===void 0)throw new Error(`hub: the size of ${t} is not in the table of fetch targets (progress aggregation invariant violated)`);return n.size},kb=(e,t,n)=>{let r=0;for(let s of e.values())r+=s.size;let o=new Map,a=(s,i)=>{if(n===void 0)return;let d=Et(i),c=s5(e,d),l=s==="downloading"?o.get(d)??0:c,u=l;for(let[m,g]of o)m!==d&&(u+=g);let p=t(i),f={phase:s,path:i.path,...p.repo===void 0?{}:{repo:p.repo},...p.revisionSha===void 0?{}:{revision:p.revisionSha},loaded:u,total:r,fileLoaded:l,fileTotal:c};try{n(f)}catch(m){console.warn(`@karume/hub: the onProgress listener threw (${s} ${i.path} \u2014 dropping only this notification; the fetch continues)`,m)}};return{downloading:(s,i)=>{o.set(Et(s),i),a("downloading",s)},complete:s=>{o.set(Et(s),s.size),a("complete",s)}}};var t4=new WeakMap,$f=class{repo;revisionSha;manifest;constructor(t,n,r){this.manifest=t,t4.set(this,n),r.repo!==void 0&&(this.repo=r.repo),r.revisionSha!==void 0&&(this.revisionSha=r.revisionSha)}},ui=(e,t)=>{let n=t4.get(e);if(n===void 0)throw new Error("hub: no source is bound to the LoadedManifest (a value rebuilt from what loadManifest returned cannot be passed)");return n.driver.pin(n.generation,t)};var vf=(e,t,n,r)=>{if(!Number.isInteger(n)||!Number.isInteger(r)||n<0||r<0||n+r>t)throw new Error(`hub: ${e} range [${n}, ${n+r}) is invalid (declared size ${t} \u2014 only ranges of non-negative integers within size can be read)`)},n4=new WeakMap,pi=class{constructor(t){n4.set(this,t)}},$b=e=>{let t=n4.get(e);if(t===void 0)throw new Error("hub: no implementation is bound to the source handle (not a value created by a hub factory)");return t},sl=e=>e instanceof pi,fi=(e,t)=>{let n=ea(t);return n===void 0?e:e.originFor(n.repo,n.revision)};var o4=(e,t,n)=>({repo:e,revision:t,...n===void 0?{}:{hubUrl:n}}),Sf=(e,t)=>({...e===void 0?{}:{headers:e},...t===void 0?{}:{signal:t}}),i5=(e,t)=>{console.warn(`@karume/hub: resolved 'main' because no revision was given (repo ${e} \u2192 ${t}).
main can be moved, so the same code may read different weights on the next start. Pin it in one of these ways:
  \u2460 pass revision: "${t}" (copying this one line completes the pin)
  \u2461 use the SOURCES table of the family's @karume/models subpath (e.g. SOURCES["sbv2-jvnv"] from @karume/models/sbv2), or KARUME_SOURCES (the tables of published distribution repos \u2014 pins verified by the package)`)},d5=(e,t)=>["hf","model",e,t.path,t.sha256],r4=(e,t)=>`${e} ${t}`,c5=()=>{let e=globalThis;return e.Deno!==void 0||typeof e.process?.versions?.node=="string"?"stream":void 0},a4=(e,t,n,r)=>{let o=o4(e,t,n),a=r.fetch??globalThis.fetch,s={...r.caches===void 0?{}:{caches:r.caches}},i={label:`repo ${e} @ ${t}`,integrity:"network",repo:e,revisionSha:t},d=async(c,{signal:l,onProgress:u})=>{await Ok(o,{path:c.path,sha256:c.sha256,expectedBytes:c.size},{init:Sf(r.headers,l),fetch:a,...u===void 0?{}:{onProgress:p=>u(p.loaded)},...s,...r.onRetry===void 0?{}:{onRetry:r.onRetry}})};return{origin:i,readManifest:async({parse:c,signal:l})=>{await _m(o,{path:rr,validate:c},{init:Sf(r.headers,l),fetch:a,...s,...r.onCacheError===void 0?{}:{onCacheError:r.onCacheError},...r.onRetry===void 0?{}:{onRetry:r.onRetry}})},readFile:async(c,{signal:l,onProgress:u})=>await _m(o,{path:c.path,sha256:c.sha256,expectedBytes:c.size},{init:Sf(r.headers,l),fetch:a,onProgress:p=>u(p.loaded),...s,...r.onCacheError===void 0?{}:{onCacheError:r.onCacheError},...r.onRetry===void 0?{}:{onRetry:r.onRetry}}),prefetchFile:async(c,{signal:l,onProgress:u})=>{await d(c,{...l===void 0?{}:{signal:l},onProgress:u})},openFile:async(c,{signal:l})=>{let u={path:c.path,sha256:c.sha256,expectedBytes:c.size},p=c5(),f={...s,...p===void 0?{}:{strategy:p},...r.onCacheError===void 0?{}:{onCacheError:r.onCacheError}},m=await Am(o,u,f);if(m===void 0&&(await d(c,{...l===void 0?{}:{signal:l}}),m=await Am(o,u,f)),m===void 0)throw new Error(`@karume/hub: the range reader for ${c.path} does not open even right after re-warming (possible causes: a cache that does not keep the recorded hash / CacheStorage is unavailable / the inventory was deleted between warming and reopening <a race with evictCachedAssets or clearHubCache>)`);let g=m;return{cost:g.strategy==="blob"?"seek":"scan",read:async(y,h,b)=>{let k=await g.read(y,h,b),{buffer:x}=k;if(!(x instanceof ArrayBuffer))throw new Error(`@karume/hub: the range read of ${c.path} returned a buffer that is not an ArrayBuffer`);return new Uint8Array(x,k.byteOffset,k.byteLength)}}},originFor:(c,l)=>a4(c,l,n,r),inventory:async c=>{let l=await $m(["hf","model",e],s),u=new Set(l.filter(p=>p.length===5).map(p=>r4(`${p[3]}`,`${p[4]}`)));return new Set(c.filter(p=>u.has(r4(p.path,p.sha256))).map(Et))},evict:async c=>{let l=[];for(let u of c)await km(d5(e,u),s)>0&&l.push(u);return l}}},s4=e=>{let{repo:t,hubUrl:n,revision:r}=e,o=r??"main",a={origin:{label:`repo ${t} @ ${o}`,integrity:"network",repo:t},resolveGeneration:async s=>{if(rs(o))return o;let i=await os(o4(t,o,n),{...s.fetch===void 0?{}:{fetch:s.fetch},init:Sf(s.headers,s.signal),...s.onRetry===void 0?{}:{onRetry:s.onRetry}});if(!rs(i))throw new Error(`@karume/hub: the resolve response for revision '${o}' is not a 40-digit lowercase hex commit SHA (response '${i}' \u2014 suspect a non-conforming mirror or a replaced fetch)`);return r===void 0&&i5(t,i),i},pin:(s,i)=>a4(t,s,n,i)};return new pi(a)};var l5=4,u5=1.5*1024*1024*1024,xf=(e,t)=>e instanceof DOMException&&e.name==="AbortError"||t?.aborted===!0&&e===t.reason,p5=e=>e.buffer instanceof ArrayBuffer&&e.byteOffset===0&&e.byteLength===e.buffer.byteLength,_f=(e,t)=>{if(!p5(e))throw new Error(`hub: the bytes of ${t} do not span the whole buffer (byteOffset ${e.byteOffset} / byteLength ${e.byteLength} / buffer ${e.buffer.byteLength})`);return e},f5=(e,t)=>{let n;try{n=new TextDecoder("utf-8",{fatal:!0}).decode(e)}catch(r){throw new Zt(`manifest: ${rr} cannot be read as UTF-8`,{cause:r})}return Q6(n,t)},Qa=async(e,t={})=>{let n=sl(e);if(!n&&(typeof e.repo!="string"||!bb(e.repo)))throw new ht(`loadManifest: repo '${e.repo}' is not an HF 'owner/name' (exactly 2 segments, allowed characters [A-Za-z0-9._-], no leading dot)`);let r=$b(n?e:s4(e)),o;try{o=await r.resolveGeneration(t)}catch(i){throw xf(i,t.signal)?i:X6(r.origin,i)}t.signal?.throwIfAborted();let a=r.pin(o,t),s;try{await a.readManifest({parse:i=>{s=f5(i,a.origin.repo)},...t.signal===void 0?{}:{signal:t.signal},sizeViolation:Z6(a.origin)})}catch(i){throw i instanceof ht||xf(i,t.signal)?i:J6(a.origin,i)}if(t.signal?.throwIfAborted(),s===void 0)throw new Error(`hub: the verification hook for ${rr} did not run (fetch layer invariant violated)`);return new $f(s,{driver:r,generation:o},a.origin)},vb=(e,t,n={})=>m5(e,t,n,u5),m5=async(e,t,n,r)=>{let o=ui(e,n),a=al(e,o.origin),s=Object.keys(t),i=new Map;for(let h of s){let b=t[h],k=Et(b);i.has(k)||i.set(k,b)}let d=[...i.values()],c=kb(i,a.originOf,n.onProgress),l=new AbortController,u=n.signal===void 0?l.signal:AbortSignal.any([l.signal,n.signal]),p=new Map,f=async h=>{u.throwIfAborted();let b;try{b=await fi(o,h).readFile(h,{signal:u,onProgress:k=>c.downloading(h,k),sizeViolation:a.sizeViolation(h)})}catch(k){throw k instanceof ht||xf(k,u)?k:a.fetchFailure(h,"fetch",k)}u.throwIfAborted(),p.set(Et(h),_f(b,h.path)),c.complete(h)},m=e4(r),g=[],y=async h=>{try{await f(h)}catch(b){l.abort(b)}finally{m.release(h.size)}};for(let h of d){if(u.aborted)break;await m.admit(h.size),g.push(y(h))}if(await Promise.all(g),l.signal.aborted)throw l.signal.reason;return u.throwIfAborted(),Object.fromEntries(s.map(h=>{let b=p.get(Et(t[h]));if(b===void 0)throw new Error(`hub: the bytes of ${t[h].path} are missing (fetch layer invariant violated)`);return[h,b]}))},g5=(e,t,n)=>{let r=e.available;if(t.length===0)throw new yn(`prefetchAssets: there is nothing to fetch (${e.session})`,{available:r});let o=new Map;for(let a of t){let s=Et(a);if(o.has(s))throw new yn(`prefetchAssets: reference '${s}' is duplicated (this surface takes the given list as is \u2014 passing the same reference twice is a caller error; the whole-file surface fetchAssets deduplicates)`,{available:r});o.set(s,a)}return kb(o,e.originOf,n.onProgress)},h5=async(e,t,n,r,o)=>{let a=new AbortController,s=r.signal===void 0?a.signal:AbortSignal.any([a.signal,r.signal]),i=async l=>{s.throwIfAborted();let u;try{u=fi(e,l)}catch(f){throw f instanceof ht?f:t.fetchFailure(l,"prefetch",f)}let p=u.prefetchFile;if(p===void 0){if(e.prefetchFile!==void 0)throw new Error(`hub: the source of the cross-repo target has no phase 1 (${Et(l)} \u2014 source contract invariant violated)`);o.complete(l);return}try{await p(l,{signal:s,onProgress:f=>o.downloading(l,f),sizeViolation:t.sizeViolation(l)})}catch(f){throw f instanceof ht||xf(f,s)?f:s.aborted?s.reason:t.fetchFailure(l,"prefetch",f)}s.throwIfAborted(),o.complete(l)},d=0,c=async()=>{try{for(;d<n.length;)await i(n[d++])}catch(l){throw a.abort(l),l}};if(await Promise.allSettled(Array.from({length:Math.min(l5,n.length)},()=>c())),a.signal.aborted)throw a.signal.reason},Sb=async(e,t,n={})=>{let r=ui(e,n),o=al(e,r.origin),a=g5(o,t,n);await h5(r,o,t,n,a),n.signal?.throwIfAborted()};var xb=(e,t,n={})=>{n.signal?.throwIfAborted();let r=ui(e,n),o=al(e,r.origin),{parts:a}=t,s=f=>{if(!Number.isInteger(f)||f<0||f>=a.length)throw new Error(`hub: part ${f} is not in this container (${a.length} declared \u2014 the index is the part's id)`);return a[f]},i;try{i=fi(r,a[0])}catch(f){throw f instanceof ht?f:o.fetchFailure(a[0],"fetch",f)}let d=i.origin.integrity==="network",c=new Map,l=f=>{let m=c.get(f);if(m!==void 0)return m;let{openFile:g}=i,h=(g===void 0?Promise.resolve({kind:"scan"}):g(s(f),{}).then(b=>b.cost==="seek"?{kind:"seek",reader:b}:{kind:"scan"})).catch(b=>{throw c.delete(f),b});return c.set(f,h),h},u,p=(f,m)=>{let g=u;if(g!==void 0&&g.part===f)return g.bytes;let y=i.readFile(m,{onProgress:()=>{},sizeViolation:o.sizeViolation(m)}).then(b=>_f(b,m.path)),h={part:f,bytes:y.catch(b=>{throw u===h&&(u=void 0),b})};return u=h,h.bytes};return{partCount:a.length,verified:d,partLength:f=>s(f).size,read:async(f,m,g)=>{let y=s(f);if(y.size===0)throw new Error(`hub: part ${f} (${y.path}) cannot be read because it is a zero-length part (a reader does not read once partLength returns 0)`);vf(`part ${f} (${y.path})`,y.size,m,g);let h=await l(f);return h.kind==="seek"?_f(await h.reader.read(m,g),y.path):(await p(f,y)).subarray(m,m+g)}}};var il=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),_b=(e,t)=>{if(!il(e))throw new Error(`${t}: missing / not an object`);return e};var Ab=(e,t,n)=>{for(let r of Object.keys(e))if(!t.includes(r))throw new Error(`${n}: unknown key '${r}' (allowed: ${t.join(" / ")})`)},ta=(e,t,n,r,o)=>{if(!Object.hasOwn(e,t))throw new Error(`${n}.${t}: missing`);let a=e[t];if(typeof a!="number"||!r(a))throw new Error(`${n}.${t}: ${o} (${String(a)})`);return a};var Af="sbv2",Rf=1,l4={"sbv2-jvnv":{repo:"hdae/karume-sbv2-jvnv",revision:"e0a32c0fb34da1dd8ab0044817b3c6c900669b00"}},b5=["styles","speakers","maxTokens","maxFrames","defaults"],w5=["speaker","style","styleWeight","sdpRatio","noiseScale","noiseScaleW","lengthScale"],i4=e=>Number.isSafeInteger(e)&&e>0,d4=(e,t,n)=>{if(!Object.hasOwn(e,t))throw new Error(`${n}.${t}: missing`);let r=e[t];if(typeof r!="string"||r.length===0)throw new Error(`${n}.${t}: not a non-empty string (${String(r)})`);return r},c4=(e,t)=>{let n=_b(e,t),r=Object.keys(n);if(r.length===0)throw new Error(`${t}: empty (at least one is required)`);let o=new Map,a=new Set;for(let s of r){let i=n[s];if(typeof i!="number"||!Number.isInteger(i)||i<0||i>=r.length)throw new Error(`${t}['${s}']: the row index is not an integer in 0..${r.length-1} (${String(i)})`);if(a.has(i))throw new Error(`${t}: row index ${i} is duplicated ('${s}' \u2014 table rows and names are not one-to-one)`);a.add(i),o.set(s,i)}return o},k5=(e,t,n)=>{let r="pipelineConfig.defaults",o=_b(e,r);Ab(o,w5,r);let a=d4(o,"speaker",r),s=d4(o,"style",r);if(!n.has(a))throw new Error(`${r}.speaker: '${a}' is not in speakers (available: ${[...n.keys()].join(" / ")})`);if(!t.has(s))throw new Error(`${r}.style: '${s}' is not in styles (available: ${[...t.keys()].join(" / ")})`);return{speaker:a,style:s,styleWeight:ta(o,"styleWeight",r,Number.isFinite,"not a finite number"),sdpRatio:ta(o,"sdpRatio",r,Number.isFinite,"not a finite number"),noiseScale:ta(o,"noiseScale",r,Number.isFinite,"not a finite number"),noiseScaleW:ta(o,"noiseScaleW",r,Number.isFinite,"not a finite number"),lengthScale:ta(o,"lengthScale",r,i=>Number.isFinite(i)&&i>0,"not a positive finite number")}},u4=e=>{Ab(e,b5,"pipelineConfig");let t=c4(Object.hasOwn(e,"styles")?e.styles:void 0,"pipelineConfig.styles"),n=c4(Object.hasOwn(e,"speakers")?e.speakers:void 0,"pipelineConfig.speakers"),r="not a positive safe integer";return{styles:t,speakers:n,maxTokens:ta(e,"maxTokens","pipelineConfig",i4,r),maxFrames:ta(e,"maxFrames","pipelineConfig",i4,r),defaults:k5(Object.hasOwn(e,"defaults")?e.defaults:void 0,t,n)}};var en=class extends Error{constructor(t,n){super(t,n),this.name="ModelInputError"}};var xe=class extends en{constructor(t,n){super(t,n),this.name="sbv2.InputError"}};var p4="style_vectors",f4="speaker_embeddings",Rb=(e,t)=>{let n=sg(e),r=n.tensors.get(t);if(r===void 0)throw new Error(`The asset has no tensor '${t}' (it contains: ${[...n.tensors.keys()].join(" / ")})`);if(r.dtype!=="F32")throw new Error(`Tensor '${t}' is not F32 (${r.dtype})`);if(r.shape.length!==2)throw new Error(`Tensor '${t}' has shape [${r.shape}], not the 2-D [rows, cols]`);let[o,a]=r.shape;return{data:new Float32Array(n.buffer.slice(r.byteOffset,r.byteOffset+r.byteLength)),rows:o,cols:a}},m4=(e,t,n,r)=>{if(r.length!==e*t)throw new Error(`Table element count ${r.length} differs from ${e}\xD7${t}`);if(!Number.isInteger(n)||n<0||n>=e)throw new Error(`Row index ${n} is outside the table (0..${e-1})`)},Pb=e=>{if(!Number.isFinite(e))throw new xe(`styleWeight ${e} is not a finite number`)},g4=(e,t,n,r,o)=>{m4(t,n,r,e),Pb(o);let a=r*n,s=new Float32Array(n);for(let i=0;i<n;i+=1){let d=e[i];s[i]=d+(e[a+i]-d)*o}return{dtype:"f32",shape:[1,n],data:s}},h4=(e,t,n,r)=>{m4(t,n,r,e);let o=r*n,a=new Float32Array(n);return a.set(e.subarray(o,o+n)),{dtype:"f32",shape:[1,n,1],data:a}};var $5=(e,t)=>e.phones.length===1&&t.has(e.phones[0]),y4=(e,t)=>e.map(n=>$5(n,t)?n.phones[0]:n.surface).join("");var b4=(e,t)=>{let n=[t],r=[0],o=a=>{for(let s of a)n.push(s),r.push(0)};o(e.leadingPunctuations);for(let[a,s]of e.moras.entries()){let{tone:i}=s;if(i!==0&&i!==1)throw new xe(`moras[${a}] (${s.kana}) has tone = ${i}, not 0/1 (give it as a raw binary tone)`);s.consonant!==void 0&&(n.push(s.consonant),r.push(i)),n.push(s.vowel),r.push(i),s.punctuations!==void 0&&o(s.punctuations)}if(n.push(t),r.push(0),n.length!==r.length)throw new Error(`phones(${n.length}) and tones(${r.length}) differ in length`);return{phones:n,tones:r}};var v5=(e,t)=>{if(!Number.isInteger(t)||t<=0)throw new Error(`Target character count ${t} is not an integer >= 1`);if(!Number.isInteger(e)||e<0)throw new Error(`Phoneme count to distribute ${e} is not a non-negative integer`);let n=Math.floor(e/t),r=e%t;return Array.from({length:t},(o,a)=>n+(a<r?1:0))},w4=(e,t,n)=>{let r=[1],o=0;for(let i of e){let d=t.tokenize(i.surface).length;if(d<=0)throw new xe(`Word surface normalised to 0 tokens: ${JSON.stringify(i.surface)}`);o+=d;for(let c of v5(i.phones.length,d))r.push(c)}r.push(1);let a=o+2;if(r.length!==a)throw new Error(`word2ph length ${r.length} differs from \u03A3tokenize(surface)+2 (${a})`);let s=r.reduce((i,d)=>i+d,0);if(s!==n)throw new Error(`sum(word2ph) ${s} differs from given_phone length ${n}`);return r};var mi=(e,t)=>{if(typeof e!="number"||!Number.isSafeInteger(e)||e<=0)throw new Error(`${t}: not a positive safe integer (${String(e)})`);return e};var k4=(e,t)=>{let n=new Map;for(let[r,o]of e.entries()){let a=n.get(o);if(a!==void 0)throw new Error(`${t}: line ${r} has the same token as line ${a}: ${JSON.stringify(o)} (line number = id, so a duplicate is a corrupt distribution)`);n.set(o,r)}};var Eb=(e,t,n)=>{let r=Math.floor(e/2);if(r<2||t-1<=r)throw new RangeError(`${n}: the log-bucket formula does not hold with bucketSize ${e} / maxPosition ${t} (bucketSize \u2265 4 and maxPosition \u2212 1 > \u230AbucketSize / 2\u230B are required)`)},S5=(e,t,n)=>{let r=Math.floor(t/2),o=e<r&&e>-r?r-1:Math.abs(e);if(o<=r)return e;let a=Math.sign(e);return(Math.ceil(Math.log(o/r)/Math.log((n-1)/r)*(r-1))+r)*a},$4=(e,t,n)=>{if(!Number.isInteger(e)||e<1)throw new RangeError(`Relative position table length ${e} is not an integer >= 1`);if(!Number.isInteger(t)||t<2)throw new RangeError(`bucketSize ${t} is not an integer >= 2`);if(!Number.isInteger(n)||n<2)throw new RangeError(`maxPosition ${n} is not an integer >= 2`);Eb(t,n,"relative position table");let r=t,o=2*r-1,a=new Int32Array(2*e-1);for(let d=-(e-1);d<=e-1;d+=1){let c=S5(d,t,n)+r;if(!Number.isFinite(c))throw new Error(`The bucket of relative position ${d} is not finite (${c})`);a[d+e-1]=c<0?0:c>o?o:c}let s=new Int32Array(e*e),i=new Int32Array(e*e);for(let d=0;d<e;d+=1)for(let c=0;c<e;c+=1){let l=a[d-c+e-1];s[d*e+c]=l,i[c*e+d]=l}return{c2pPos:{dtype:"i32",shape:[e,e],data:s},p2cPos:{dtype:"i32",shape:[e,e],data:i}}};var Bb=(e,t)=>{if(typeof e!="object"||e===null||Array.isArray(e))throw new Error(`${t}: not an object`);return e},dl=(e,t)=>{if(typeof e!="number"||!Number.isFinite(e))throw new Error(`${t}: not a finite number (${String(e)})`);return e},cl=(e,t)=>{let n=dl(e,t);if(!Number.isInteger(n))throw new Error(`${t}: not an integer (${n})`);return n},v4=(e,t)=>{if(!Array.isArray(e))throw new Error(`${t}: not an array`);return e.map((n,r)=>{if(typeof n!="string")throw new Error(`${t}[${r}]: not a string`);return n})},x5=(e,t)=>{let n=Bb(e,t);return{sdpRatio:dl(n.sdpRatio,`${t}.sdpRatio`),noiseScale:dl(n.noiseScale,`${t}.noiseScale`),noiseScaleW:dl(n.noiseScaleW,`${t}.noiseScaleW`),lengthScale:dl(n.lengthScale,`${t}.lengthScale`)}},_5=(e,t)=>{let n=Bb(e,t),r=cl(n.positionBuckets,`${t}.positionBuckets`),o=cl(n.maxPosition,`${t}.maxPosition`);if(r<2)throw new Error(`${t}.positionBuckets: less than 2 (${r})`);if(o<2)throw new Error(`${t}.maxPosition: less than 2 (${o})`);return Eb(r,o,t),{positionBuckets:r,maxPosition:o}},S4=(e,t)=>{let n=Bb(e,t),r=v4(n.symbols,`${t}.symbols`);if(r.length===0)throw new Error(`${t}.symbols: empty`);let o=new Map(r.map((d,c)=>[d,c]));if(o.size!==r.length)throw new Error(`${t}.symbols: has duplicates (the IDs would not be unique)`);let a=n.pad;if(typeof a!="string"||!o.has(a))throw new Error(`${t}.pad: not in the symbol table (${JSON.stringify(a)})`);let s={symbols:r,symbolToId:o,pad:a,punctuations:new Set(v4(n.punctuations,`${t}.punctuations`)),toneStart:cl(n.toneStart,`${t}.toneStart`),languageId:cl(n.languageId,`${t}.languageId`),numTones:mi(n.numTones,`${t}.numTones`),numLanguages:mi(n.numLanguages,`${t}.numLanguages`),blankId:cl(n.blankId,`${t}.blankId`),samplingRate:mi(n.samplingRate,`${t}.samplingRate`),hopLength:mi(n.hopLength,`${t}.hopLength`),bertHiddenFromEnd:mi(n.bertHiddenFromEnd,`${t}.bertHiddenFromEnd`),bertRelPos:_5(n.bertRelPos,`${t}.bertRelPos`),...n.defaults===void 0?{}:{defaults:x5(n.defaults,`${t}.defaults`)}};if(n.addBlank!==!0)throw new Error(`${t}.addBlank: not true (unsupported by the pipeline, which assumes add_blank)`);let i=Math.min(r.length,s.numTones,s.numLanguages);if(s.blankId<0||s.blankId>=i)throw new Error(`${t}.blankId: outside the phoneme / tone / language embeddings (${s.blankId} / 0..${i-1} \u2014 symbol table ${r.length} entries, numTones ${s.numTones}, numLanguages ${s.numLanguages})`);if(s.languageId<0||s.languageId>=s.numLanguages)throw new Error(`${t}.languageId: outside the language embedding (${s.languageId} / 0..${s.numLanguages-1})`);return s},A5=(e,t)=>t.map(n=>{let r=e.symbolToId.get(n);if(r===void 0)throw new xe(`Phoneme ${JSON.stringify(n)}, which is not in the symbol table, appears in phones (cannot be mapped to an ID). Suspect a mismatch between the phoneme symbols of the utterance (moras / words) and the symbol table of the JP-Extra model.`);return r}),Ob=(e,t)=>{let n=new Array(e.length*2+1).fill(t);for(let[r,o]of e.entries())n[r*2+1]=o;return n},x4=(e,t,n)=>{if(t.length!==n.length)throw new Error(`phones(${t.length}) and tones(${n.length}) differ in length`);let r=A5(e,t),o=n.map((a,s)=>{let i=a+e.toneStart;if(i<0||i>=e.numTones)throw new Error(`Tone ID ${i} (position ${s}, raw value ${a}) is outside the tone embedding (0..${e.numTones-1})`);return i});if(e.languageId<0||e.languageId>=e.numLanguages)throw new Error(`Language ID ${e.languageId} is outside the language embedding`);return{phoneIds:Ob(r,e.blankId),toneIds:Ob(o,e.blankId),languageIds:Ob(r.map(()=>e.languageId),e.blankId)}},_4=e=>{if(e.length===0)throw new Error("base word2ph is empty (the sentinels at both ends are missing)");let t=e.map(n=>n*2);return t[0]+=1,t};var R5=(e,t)=>{let n=t.flatMap(o=>o.phones),r=e.slice(1,-1);if(n.length!==r.length)throw new xe(`The phoneme count ${r.length} built from moras differs from the phoneme count ${n.length} of words (pass moras and words taken from the same analysis \u2014 to change the reading, redo the analysis)`);for(let[o,a]of r.entries())if(a!==n[o])throw new xe(`Phoneme[${o}] = ${JSON.stringify(a)} built from moras differs from words' ${JSON.stringify(n[o])} (only tone may be changed \u2014 edits that change phonemes (rewriting vowel / consonant, adding or removing symbols) are not accepted)`)},A4=(e,t,n)=>{let{phones:r,tones:o}=b4(e,n.pad);R5(r,e.words);let a=y4(e.words,n.punctuations),s=w4(e.words,t,r.length),i=t.encode(a);if(i.length!==s.length)throw new xe(`input_ids length(${i.length}) !== word2ph length(${s.length}) (bertText=${JSON.stringify(a)})`);return{phones:r,tones:o,bertText:a,baseWord2ph:s,inputIds:i,word2ph:_4(s),ids:x4(n,r,o)}};var Cb=(e,t)=>{if(!Number.isInteger(t)||t<1)throw new Error(`hidden_states position from the end ${t} is not an integer >= 1`);if(e.length<t)throw new Error(`hidden_states has only ${e.length} entries (at least ${t} are required)`);return e[e.length-t]},R4=(e,t,n)=>{if(t<=0||e.length%t!==0)throw new Error(`hidden length ${e.length} is not divisible by tokenCount ${t}`);if(n.length!==t)throw new Error(`DeBERTa token count ${t} differs from word2ph length ${n.length} (suspect a mismatch between the character tokenisation and word2ph)`);let r=e.length/t,o=n.reduce((i,d)=>i+d,0),a=new Float32Array(r*o),s=0;for(let i=0;i<t;i+=1){let d=i*r;for(let c=0;c<n[i];c+=1){for(let l=0;l<r;l+=1)a[l*o+s]=e[d+l];s+=1}}return{data:a,dim:r,columns:s}};var Tb=(e,t)=>{let n=0,r=e.length-1;for(;n<=r;){let o=n+r>>1,[a,s]=e[o];if(t<a)r=o-1;else if(t>s)n=o+1;else return!0}return!1};var Pf=class e{#e;#t;#n;constructor(t,n,r){this.#e=t,this.#t=n,this.#n=r}static fromVocabText(t,n,r){let o=t.split(/\r?\n/);o[o.length-1]===""&&o.pop(),k4(o,"vocabText");let a=new Map;for(let[i,d]of o.entries())a.set(d,i);let s=o.length;for(let[i,d]of Object.entries(r))if(d>=s)throw new Error(`${i} ${d} is >= the vocabulary row count ${s}`);return new e(a,n,r)}tokenize(t){let n="";for(let o of t){let a=o.codePointAt(0);a!==void 0&&(Tb(this.#t.removed,a)||(n+=Tb(this.#t.spaced,a)?" ":o))}let r=[];for(let o of n.normalize("NFC").split(/\s+/))if(o!=="")for(let a of o.normalize("NFKC"))r.push(a);return r}encode(t){let n=[this.#n.clsId];for(let r of this.tokenize(t))n.push(this.#e.get(r)??this.#n.unkId);return n.push(this.#n.sepId),n}};var E4=(e,t)=>{if(!Array.isArray(e))throw new Error(`${t}: the range table is not an array`);let n=-1;return e.map((r,o)=>{if(!Array.isArray(r)||r.length!==2||typeof r[0]!="number"||typeof r[1]!="number")throw new Error(`${t}[${o}]: the range is not a [start, end] pair of numbers`);let[a,s]=[r[0],r[1]];if(!Number.isInteger(a)||!Number.isInteger(s)||a<0||s>1114111)throw new Error(`${t}[${o}]: range [${a}, ${s}] is not a pair of integers in 0..${1114111}`);if(a>s)throw new Error(`${t}[${o}]: range [${a}, ${s}] has start greater than end`);if(a<=n)throw new Error(`${t}[${o}]: range [${a}, ${s}] starts at or below the previous end ${n} (not ascending and non-overlapping \u2014 the binary search would silently miss)`);return n=s,[a,s]})},O4=2147483647,B4=(e,t)=>{if(!il(e))throw new Error(`${t}: not an object`);let n=e.special;if(!il(n))throw new Error(`${t}.special: not an object`);let[r,o,a]=[n.clsId,n.sepId,n.unkId];if(typeof r!="number"||typeof o!="number"||typeof a!="number")throw new Error(`${t}.special: clsId / sepId / unkId are not numbers`);for(let[c,l]of[["clsId",r],["sepId",o],["unkId",a]])if(!Number.isInteger(l)||l<0||l>O4)throw new Error(`${t}.special.${c}: not an integer in 0..${O4} (${l})`);let s=e.vocabText;if(typeof s!="string"||s.length===0)throw new Error(`${t}.vocabText: empty`);let i=e.cleanRanges;if(!il(i))throw new Error(`${t}.cleanRanges: not an object`);let d={removed:E4(i.removed,`${t}.cleanRanges.removed`),spaced:E4(i.spaced,`${t}.cleanRanges.spaced`)};return Pf.fromVocabText(s,d,{clsId:r,sepId:o,unkId:a})};var C4=(e,t,n,r,o,a)=>{let s=e.length;if(t.length!==s||n.length!==s)throw new Error(`Length mismatch logw_sdp=${s} logw_dp=${t.length} x_mask=${n.length}`);let i=new Int32Array(s),d=0;for(let u=0;u<s;u+=1){let p=e[u]*r+t[u]*(1-r),f=Math.ceil(Math.exp(p)*n[u]*o);if(!Number.isFinite(f)||f<0)throw new Error(`Phoneme ${u} has duration ${f}, which is not a finite non-negative value`);i[u]=f,d+=f}if(d<1)throw new Error("The total frame count is 0 (not an utterance \u2014 suspect x_mask or the front output)");if(d>a)throw new xe(`The total frame count ${d} exceeds the distribution's maximum maxFrames=${a} (split the text into shorter parts or lower lengthScale)`);let c=new Int32Array(d),l=0;for(let u=0;u<s;u+=1)c.fill(u,l,l+i[u]),l+=i[u];return{wCeil:i,totalFrames:d,expandIdx:c}};var T4=(e,t,n,r,o,a)=>{if(!Number.isInteger(r)||r<=0)throw new Error(`Channel count ${r} is not an integer >= 1`);if(t.length!==e.length)throw new Error(`m_p(${e.length}) and logs_p(${t.length}) differ in element count`);let s=e.length/r;if(!Number.isInteger(s))throw new Error(`m_p element count ${e.length} is not divisible by C=${r}`);let i=n.length;if(o.length!==r*i)throw new Error(`Noise length ${o.length} differs from C\xB7Ty(${r*i})`);let d=new Float32Array(r*i);for(let c=0;c<r;c+=1){let l=c*s,u=c*i;for(let p=0;p<i;p+=1){let f=n[p];if(f<0||f>=s)throw new Error(`Expansion index ${f} (frame ${p}) is outside P=${s}`);let m=l+f;d[u+p]=e[m]+o[u+p]*Math.exp(t[m])*a}}return d};var Ef=e=>{if(!Number.isInteger(e)||e<0||e>Number.MAX_SAFE_INTEGER)throw new en(`seed ${e} is not a non-negative safe integer`)};var P5=0x9e3779b97f4a7c15n,E5=0xbf58476d1ce4e5b9n,O5=0x94d049bb133111ebn,ll=(1n<<64n)-1n,B5=1n<<53n,C5=e=>{let t=e+P5&ll,n=t;return n=(n^n>>30n)*E5&ll,n=(n^n>>27n)*O5&ll,{state:t,value:(n^n>>31n)&ll}},Of=class{#e;constructor(t){Ef(t),this.#e=BigInt(t)&ll}#t(){let{state:t,value:n}=C5(this.#e);return this.#e=t,Number(n>>11n)/Number(B5)}normals(t,n=1){if(!Number.isInteger(t)||t<0)throw new RangeError(`Element count ${t} is not a non-negative integer`);let r=new Float32Array(t);for(let o=0;o<t;o+=2){let a=this.#t()||5551115123125783e-32,s=this.#t(),i=Math.sqrt(-2*Math.log(a));r[o]=i*Math.cos(2*Math.PI*s)*n,o+1<t&&(r[o+1]=i*Math.sin(2*Math.PI*s)*n)}return r}};var I4=(e,t=4)=>{if(!Number.isInteger(e)||e<1)throw new RangeError(`Relative position table length ${e} is not an integer >= 1`);if(!Number.isInteger(t)||t<0)throw new RangeError(`Window size ${t} is not a non-negative integer`);let n=new Int32Array(e*e),r=new Float32Array(e*e),o=2*t;for(let s=0;s<e;s+=1)for(let i=0;i<e;i+=1){let d=i-s,c=d+t;n[s*e+i]=c<0?0:c>o?o:c,r[s*e+i]=d>=-t&&d<=t?1:0}let a=[e,e];return{idxK:{dtype:"i32",shape:[...a],data:n},valid:{dtype:"f32",shape:[...a],data:r}}};var N4=()=>{let e=Promise.resolve();return t=>{let n=e.then(t);return e=n.then(()=>{},()=>{}),n}};var Bf={shaderF16:{wanted:e=>e.shaderF16===!0,acquire:{shaderF16:"available"},label:"shader-f16",declare:{shaderF16:!0}}},G4=e=>({features:Object.values(Bf).map(t=>t.label).filter(t=>t!==e),wgslLanguageFeatures:[],subgroupLanesLinear:!1,limits:{maxComputeWorkgroupStorageSize:0}}),M4=(e,t)=>{let n=r=>Vc(t,r).switches.map(o=>o.key).join(",");return n(G4(e))!==n(G4())},L4=e=>Object.values(Bf).filter(t=>M4(t.label,e)).map(t=>t.label),D4=(e,t)=>{let n=e;for(let r of Object.values(Bf))!(n!==void 0&&r.wanted(n))&&M4(r.label,t)&&(n={...n,...r.declare});return n},F4=(e,t)=>{let n=t?.attentionScoreStorage==="none"?{subgroups:"available"}:{};if(e===void 0)return n;for(let r of Object.values(Bf))r.wanted(e)&&(n={...n,...r.acquire});return n},Cf=(e,t,n)=>{if(e===void 0)return;let r=e,o=t,a=[];for(let s of Object.keys(r)){let i=r[s];if(i===void 0)continue;let d=o[s];if(d===void 0)throw new Error(`${n}: the required limit '${s}' is not in the runtime's limits (vocabulary drift between hub and runtime \u2014 tests/limit_vocabulary_test.ts)`);d<i&&a.push(`${s}: required ${i} / this GPU has ${d}`)}if(a.length>0)throw new Error(`${n}: this GPU does not meet the required device limits: ${a.join(", ")} (choose another quant)`)},W4=(e,t,n,r)=>{Cf(t,n.limits,r),Hc(n,e)},U4=async(e,t,n)=>{let r=t===void 0?await ku():t.limits;Cf(e,r,n)};var z4=(e,t,n)=>n.flatMap(r=>{let o=Object.hasOwn(e,r)?e[r]:void 0;return o===void 0?[]:[{role:r,graph:t(r).graph,receives:o.receives,...o.lender===void 0?{}:{lender:{role:o.lender,graph:t(o.lender).graph}}}]}),q4=(e,t)=>{if(t==="all")return e;let n={};for(let r of t)n={...n,...Gb[r](e)};return n},Gb={numerics:({numerics:e})=>e===void 0?{}:{numerics:e},linearCompute:({linearCompute:e})=>e===void 0?{}:{linearCompute:e},convCompute:({convCompute:e})=>e===void 0?{}:{convCompute:e},attentionCompute:({attentionCompute:e})=>e===void 0?{}:{attentionCompute:e},attentionScoreStorage:({attentionScoreStorage:e})=>e===void 0?{}:{attentionScoreStorage:e},fullStateStorage:({fullStateStorage:e})=>e===void 0?{}:{fullStateStorage:e},packedStaticQuantize:({packedStaticQuantize:e})=>e===void 0?{}:{packedStaticQuantize:e},integerGemv:({integerGemv:e})=>e===void 0?{}:{integerGemv:e}},Nb=e=>{let t={};for(let n of Object.values(Gb))t={...t,...n(e)};return t},K4=e=>Nb(e);var V4=(e,t)=>{let n=["session",...Object.keys(Gb)].filter(r=>Object.hasOwn(e,r));if(n.length!==0)throw new en(`${t}: ${n.join(" / ")} ${n.length===1?"is not an option of the query":"are not options of the query"} (it judges the preset's declaration with one setting at a time; a caller's settings are not an input)`)};var ul=(e,t)=>typeof t=="string"&&e.includes(t),T5={numerics:()=>{},linearCompute:({linearCompute:e})=>e===void 0||ul(gn.linearCompute,e)?void 0:"linearCompute is invalid",convCompute:({convCompute:e})=>e===void 0||ul(gn.convCompute,e)?void 0:"convCompute is invalid",attentionCompute:({attentionCompute:e})=>e===void 0||ul(gn.attentionCompute,e)?void 0:"attentionCompute is invalid",attentionScoreStorage:({attentionScoreStorage:e})=>e===void 0||ul(gn.attentionScoreStorage,e)?void 0:"attentionScoreStorage is invalid",fullStateStorage:({fullStateStorage:e})=>e===void 0||ul(gn.fullStateStorage,e)?void 0:"fullStateStorage is invalid",packedStaticQuantize:({packedStaticQuantize:e})=>e===void 0||typeof e=="boolean"?void 0:"packedStaticQuantize must be a boolean",integerGemv:({integerGemv:e})=>e===void 0||typeof e=="boolean"?void 0:"integerGemv must be a boolean"},Tf=e=>{for(let t of Object.values(T5)){let n=t(e);if(n!==void 0)return n}return Zo(e)},I5=(e,t)=>{if(e===void 0||t===void 0)return{};if(Zo({numerics:t})!==void 0)return{};let n=t.level??e.level,r={...e.ops,...t.ops};return{numerics:{...n===void 0?{}:{level:n},...Object.keys(r).length===0?{}:{ops:r}}}},H4=(e,t)=>({...e,...t,...I5(e.numerics,t.numerics)}),Ib=e=>JSON.stringify(e),N5=(e,t,n)=>fb(e,no(e),t,n),Mb=(e,t,n=N5)=>e.map(r=>({receiver:r,judgements:Object.keys(t).length===0?[]:n(r.graph,t,r.lender?.graph)})),j4=(e,t)=>{let n=e[0]?.judgements??[];for(let{key:r,value:o}of n){if(!t(r))continue;let a=e.flatMap(({receiver:i,judgements:d})=>i.receives==="all"||i.receives.some(c=>c===r)?d.filter(c=>c.key===r).map(c=>({receiver:i,judgement:c})):[]),s=a.find(({judgement:i})=>i.refusal!==void 0);if(s!==void 0)return{key:r,message:`${r} ${Ib(o)} cannot run on '${s.receiver.role}': ${s.judgement.refusal}`};if(!a.some(({judgement:i})=>i.places>0)){let i=a.map(({receiver:d})=>`'${d.role}'`);return{key:r,message:i.length===0?`${r} ${Ib(o)} has no effect: no component of this model receives it`:`${r} ${Ib(o)} has no effect: no op of ${i.join(" / ")} takes it at any input shape`}}}},G5=(e,t)=>{let n=`${e}: ${t.message}`;return t.origin==="caller"?new en(n):new Error(n)},M5=(e,t)=>{let n=H4(e,t),r=Tf(n);return r===void 0?{effective:n}:{refusal:{origin:r===Tf(e)?"declaration":"caller",message:r}}};var L5=(e,t)=>{if(Tf(e)===void 0)return e;let n=H4(t,e);return Tf(n)===void 0?n:void 0};var Lb=(e,t,n,r=Mb)=>{let o=Nb(t),a=Nb(n),s=M5(o,a);if("refusal"in s)return{accepted:!1,refusal:s.refusal};let{effective:i}=s;if(Object.keys(a).length>0){let l=L5(o,a),u=l===void 0?void 0:j4(r(e,l),p=>Object.hasOwn(o,p));if(u!==void 0)return{accepted:!1,effective:i,refusal:{origin:"declaration",message:u.message}}}let d=r(e,i),c=j4(d,()=>!0);return c===void 0?{accepted:!0,effective:i,judged:d}:{accepted:!1,effective:i,judged:d,refusal:{origin:Object.hasOwn(a,c.key)?"caller":"declaration",message:c.message}}},Y4=(e,t,n,r)=>{if(e.length===0)throw new Error(`${r}: no Session receives the settings (the family's routing is empty)`);let o=Lb(e,t,n);if(!o.accepted)throw G5(r,o.refusal);return o.effective};var Q4={numerics:{ops:{linear:"reorder"}},linearCompute:"f32"},Db={linearCompute:()=>gn.linearCompute.map(e=>({value:e,setting:{linearCompute:e},with:{}})),convCompute:()=>gn.convCompute.map(e=>({value:e,setting:{convCompute:e},with:{}})),attentionCompute:()=>gn.attentionCompute.map(e=>({value:e,setting:{attentionCompute:e},with:{}})),attentionScoreStorage:()=>gn.attentionScoreStorage.map(e=>({value:e,setting:{attentionScoreStorage:e},with:e==="none"?{attentionCompute:"a8"}:{}})),fullStateStorage:()=>gn.fullStateStorage.map(e=>({value:e,setting:{fullStateStorage:e},with:{}})),packedStaticQuantize:()=>[!1,!0].map(e=>({value:e,setting:{packedStaticQuantize:e},with:e?Q4:{}})),integerGemv:()=>[!1,!0].map(e=>({value:e,setting:{integerGemv:e},with:e?{...Q4,packedStaticQuantize:!0}:{}}))},Z4=()=>Object.keys(Db).filter(e=>Object.hasOwn(Db,e)).map(e=>({key:e,candidates:Db[e]()})),J4=(e,t)=>e==="all"||e.includes(t),D5=(e,t)=>e.filter(({receiver:n})=>J4(n.receives,t)).map(({receiver:n,judgements:r})=>({role:n.role,count:r.find(o=>o.key===t)?.places??0})),F5=()=>{let e=mb(),t=new Map,n=(o,a,s)=>{let i=t.get(o);return i===void 0&&(i=no(o),t.set(o,i)),e(o,i,a,s)},r=new Map;return(o,a)=>{let s=JSON.stringify(a),i=r.get(s);if(i!==void 0)return i;let d=Mb(o,a,n);return r.set(s,d),d}},W5=e=>{let t=Z4().map(({key:r})=>r),n=new Map;return(r,o)=>r.map(a=>{let s=q4(o,a.receives),i=`${a.role}\0${JSON.stringify(s)}`,d=n.get(i);if(d!==void 0)return d;let c=gb(a.graph,s,e),l=s,u=c.options,p={role:a.role,switches:t.flatMap(f=>{let m=l[f],g=u[f];if(m===g||!X4(m)||!X4(g))return[];let y=c.switches.find(h=>h.switched.includes(f));if(y===void 0)throw new Error(`${a.role}: ${f} runs as ${String(g)} on the device, but no device switch names it`);return[{key:f,value:m,runs:g,message:y.message}]}),onlineAttention:c.onlineAttention,features:c.features,attentionCanary:c.attentionCanary};return n.set(i,p),p})},X4=e=>typeof e=="string"||typeof e=="boolean",U5=(e,t,n,r,o,a)=>{let s={...o.with,...o.setting},i=Lb(e.receivers,e.declared,s,t),d=i.judged??(i.effective===void 0?void 0:t(e.receivers,i.effective)),l=e.familyRefusal?.(s)??(i.accepted?void 0:i.refusal.message);return{value:o.value,accepted:l===void 0,...l===void 0?{}:{refusal:l},places:a||d===void 0?[]:D5(d,r),judgedWith:o.with,requiresFeatures:i.effective===void 0?[]:L4(i.effective),...n===void 0?{}:{device:i.effective===void 0?[]:n(e.receivers,i.effective)}}},eP=(e,t,n)=>{let r=F5(),o=n===void 0?void 0:W5(n);return structuredClone({model:e.model,quant:e.quant,declared:K4(t.declared),sessions:t.receivers.map(({role:a,receives:s,lender:i})=>({role:a,receives:s,...i===void 0?{}:{lender:i.role}})),settings:Z4().filter(({key:a})=>t.receivers.some(s=>J4(s.receives,a))).map(({key:a,candidates:s})=>({key:a,values:s.map((i,d)=>U5(t,r,o,a,i,d===0))}))})};var Pe=class extends Error{constructor(t){super(t),this.name="ConvertError"}};var pl=127,tP=2**-126,If=Object.freeze(["int8-sym","f16","bf16","f32"]),fl=e=>new Uint8Array(e.buffer,e.byteOffset,e.byteLength),j5=e=>{let t=Math.round(e);return t-e===.5&&t&1?t-1:t},z5=(e,t,n,r)=>{let o=t[n],a=n===0?1:t[0],s=e.length/(a*o),i=new Float64Array(o);for(let l=0,u=0;l<a;l+=1)for(let p=0;p<o;p+=1){let f=i[p];for(let m=0;m<s;m+=1,u+=1){let g=e[u];if(!Number.isFinite(g))throw new Pe(`${r}: element ${u} is ${g}; int8-sym quantizes finite values only`);let y=Math.abs(g);y>f&&(f=y)}i[p]=f}let d=new Float32Array(o);for(let l=0;l<o;l+=1){let u=Math.fround(i[l]/pl);d[l]=u<tP?tP:u}let c=new Int8Array(e.length);for(let l=0,u=0;l<a;l+=1)for(let p=0;p<o;p+=1){let f=d[p];for(let m=0;m<s;m+=1,u+=1){let g=j5(Math.fround(e[u]/f));c[u]=g>pl?pl:g<-pl?-pl:g}}return{data:fl(c),scale:fl(d)}},q5=(e,t)=>{let n=new Uint32Array(e.buffer,e.byteOffset,e.length),r=new Uint16Array(e.length);for(let o=0;o<n.length;o+=1){let a=n[o];if((a&2147483647)>2139095040)throw new Pe(`${t}: element ${o} is NaN, which bf16 storage does not take`);if(a&65535)throw new Pe(`${t}: element ${o} (${e[o]}) is not a bf16 value (bf16 storage takes values as they are and does not round them)`);r[o]=a>>>16}return fl(r)},K5=(e,t)=>{let n=new Float16Array(e.length);for(let r=0;r<e.length;r+=1){let o=e[r];if(Number.isNaN(o))throw new Pe(`${t}: element ${r} is NaN, which f16 storage does not take`);if(Math.f16round(o)!==o)throw new Pe(`${t}: element ${r} (${o}) is not an f16 value (f16 storage takes values as they are and does not round them)`);n[r]=o}return fl(n)},nP=(e,t,n,r,o)=>{switch(e){case"int8-sym":return z5(t,n,r,o);case"f16":return{data:K5(t,o)};case"bf16":return{data:q5(t,o)};case"f32":return{data:fl(t)};default:throw new Pe(`${o}: codec '${e}' is not one this package encodes`)}};var rP=["f16","bf16"],V5=(e,t)=>e.byteLength===t.byteLength&&e.every((n,r)=>n===t[r]),oP=async(e,t)=>{let n={partCount:e.partCount,verified:e.verified,partLength:r=>r===0?t.byteLength:e.partLength(r),read:(r,o,a)=>r===0?Promise.resolve(t.subarray(o,o+a)):Promise.reject(new Pe(`the plan reads part 0 only, not part ${r}`))};return await ho({kind:"source",source:n})},aP=e=>{let t=[];for(let[n,r]of Object.entries(e.graphs))for(let[o,a]of r.supplies)a.origin==="model"&&t.push({graph:n,initializer:o,shape:r.declaration.values[o].shape.map(Number),supply:a});return t},H5=(e,t)=>{let n=!1,r=s=>{let i=s.encoding.codec;return i===t||!rP.includes(i)?s:(n=!0,{...s,encoding:{...s.encoding,codec:t}})},o=Object.fromEntries(Object.entries(e.binding).map(([s,i])=>[s,Object.fromEntries(Object.entries(i).map(([d,c])=>[d,r(c)]))]));if(!n)return;let a=[...new Set(e.codecs.map(s=>rP.includes(s)?t:s))];return{...e,codecs:a,binding:o}},Y5=(e,t,n)=>{let r=ua(n),o=e.byteLength-t.header.modelDescriptorLength,a=new Uint8Array(new ArrayBuffer(o+r.byteLength));a.set(e.subarray(0,o),0),a.set(r,o);let s=o-t.header.graphDescriptorLength;return new DataView(a.buffer).setBigUint64(s-8,BigInt(r.byteLength),!0),a},Fb=async(e,t={})=>{let n=e.partLength(0),r=await e.read(0,0,n);if(r.byteLength!==n)throw new Pe(`the target's part 0 read gave ${r.byteLength} bytes, not its length ${n}`);let o=await oP(e,r),a=o.model;if(a===void 0)throw new Pe("the target is a graph container (krg); a plan needs a krm");let s=r.subarray(n-o.header.modelDescriptorLength);if(!V5(ua(a),s))throw new Pe("the target's model descriptor is not in canonical form, so its hashes cannot be replaced in place");let i=t.float16Codec===void 0?void 0:H5(a,t.float16Codec);if(i===void 0)return{part0:r,opened:o,model:a,initializers:aP(o)};let d=Y5(r,o,i),c=await oP(e,d);return{part0:d,opened:c,model:i,initializers:aP(c)}},Wb=async(e,t={})=>(await Fb(e,t)).initializers.map(({graph:n,initializer:r,supply:o})=>({graph:n,initializer:r,codec:o.encoding.codec}));var Q5={F32:4,F16:2,BF16:2},sP=(e,t)=>t*Q5[e],iP=(e,t)=>{switch(e){case"F32":return t.byteOffset%4===0?new Float32Array(t.buffer,t.byteOffset,t.byteLength/4):new Float32Array(t.slice().buffer);case"F16":return jc(t);case"BF16":return Wc(t)}};var cP="0".repeat(64),Ub=e=>e.reduce((t,n)=>t*n,1),X5=(e,t)=>e.length===t.length&&e.every((n,r)=>n===t[r]),dP=e=>If.includes(e),jb=async e=>{let{target:t,tensors:n}=e,r=await Fb(t,e.float16Codec===void 0?{}:{float16Codec:e.float16Codec}),o=[],a=new Set,s=[];for(let S of r.initializers){let{graph:_,initializer:A,shape:P,supply:C}=S,G=e.tensorName===void 0?A:e.tensorName(A),M=`graph '${_}' initializer '${A}'`,O=C.encoding.codec;dP(O)||o.push(`${M}: codec '${O}' is not one this package encodes (${If.join(" / ")})`);let I=n.get(G);if(I===void 0){o.push(`${M}: the tensor list has no tensor '${G}'`);continue}if(a.add(G),!X5(I.shape,P)){o.push(`${M}: tensor '${G}' has shape [${I.shape.join(", ")}] (${Ub(I.shape)} elements), the plan declares [${P.join(", ")}] (${Ub(P)} elements)`);continue}dP(O)&&s.push({planned:S,tensor:G,where:`${M} (tensor '${G}')`})}let i=new Map,d=new Set,c=(S,_)=>{d.add(S.id);let A=i.get(S.part)??[];A.push({offset:S.offset,length:S.length,..._}),i.set(S.part,A)};for(let S of s){let{supply:_}=S.planned,A=0;for(let P of _.blocks)c(P,{conversion:S,of:"data",payloadOffset:A,payloadBytes:P.payloadBytes}),A+=P.payloadBytes;if(_.scale!==void 0){A=0;for(let P of _.scale.pieces??[_.scale])c(P,{conversion:S,of:"scale",payloadOffset:A,payloadBytes:P.payloadBytes}),A+=P.payloadBytes}}for(let S of i.values())S.sort((_,A)=>_.offset-A.offset);let l=new Map([[1,[...r.opened.graph.const.blocks]]]);for(let S of r.model.blocks){if(S.role!=="asset")continue;i.has(S.part)&&o.push(`part ${S.part} holds asset block '${S.id}' beside converted blocks (the exporter writes assets in parts of their own)`);let _=l.get(S.part)??[];_.push(S),l.set(S.part,_)}if(o.length>0)throw new Pe(`the tensor list cannot be converted to the target's plan:
- ${o.join(`
- `)}`);let u=mo(cP,"the invalid sha256"),p={...r.model,parts:r.model.parts.map(S=>i.has(S.index)?{...S,sha256:u}:S),blocks:r.model.blocks.map(S=>d.has(S.id)?{...S,sha256:u}:S)},f=r.part0.slice();f.set(ua(p),f.byteLength-r.opened.header.modelDescriptorLength);let m=e.retainEncoded===!0,g=new Map,y=async({planned:S,tensor:_,where:A})=>{let P=n.get(_);if(P===void 0)throw new Pe(`${A}: the tensor list has no tensor`);let C=await P.read(),G=sP(P.dtype,Ub(S.shape));if(C.byteLength!==G)throw new Pe(`${A}: reading the tensor gave ${C.byteLength} bytes, ${P.dtype} [${P.shape.join(", ")}] is ${G}`);let{supply:M}=S,O=nP(M.encoding.codec,iP(P.dtype,C),S.shape,M.encoding.rowAxis??0,A),I=M.blocks.reduce((U,ee)=>U+ee.payloadBytes,0);if(O.data.byteLength!==I||O.scale?.byteLength!==M.scale?.payloadBytes)throw new Error(`${A}: the encoded payload (${O.data.byteLength} / scale ${String(O.scale?.byteLength)} bytes) differs from the plan's (${I} / scale ${String(M.scale?.payloadBytes)})`);return O},h=S=>{let _=g.get(S);if(_!==void 0)return _;let A=y(S);return m||g.clear(),g.set(S,A),A.catch(()=>{g.get(S)===A&&g.delete(S)}),A},b=async(S,_,A)=>{let P=new Uint8Array(new ArrayBuffer(A)),C=_+A;for(let G of S){if(G.offset>=C)break;let M=Math.max(_,G.offset),O=Math.min(C,G.offset+G.payloadBytes);if(M>=O)continue;let I=await h(G.conversion),U=G.of==="data"?I.data:I.scale;if(U===void 0)throw new Error(`${G.conversion.where}: no scale was encoded`);let ee=G.payloadOffset+(M-G.offset);P.set(U.subarray(ee,ee+(O-M)),M-_)}return P},k=async(S,_,A)=>{if(t.verified)return t.read(S,_,A);let P=_+A,C=(l.get(S)??[]).filter(I=>I.offset<P&&I.offset+I.length>_);if(C.length===0)return t.read(S,_,A);let G=Math.min(_,...C.map(I=>I.offset)),M=Math.max(P,...C.map(I=>I.offset+I.length)),O=await t.read(S,G,M-G);if(O.byteLength!==M-G)throw new Pe(`part ${S}: the target read gave ${O.byteLength} bytes, not ${M-G}`);for(let I of C){let U=await go(O.subarray(I.offset-G,I.offset-G+I.length));if(U!==I.sha256)throw new Pe(`part ${S}: the target's block at ${I.offset} has sha256 ${U}, its descriptor declares ${I.sha256}`)}return O.subarray(_-G,P-G)},x=S=>S===0?f.byteLength:t.partLength(S);return{source:{partCount:t.partCount,verified:!0,partLength:x,read:async(S,_,A)=>{if(!Number.isSafeInteger(S)||S<0||S>=t.partCount)throw new Pe(`part ${S} does not exist (${t.partCount} parts)`);if(!Number.isSafeInteger(_)||!Number.isSafeInteger(A)||_<0||A<0||_+A>x(S))throw new Pe(`part ${S}: range (offset ${_}, length ${A}) is not inside its ${x(S)} bytes`);if(A===0)return new Uint8Array(new ArrayBuffer(0));if(S===0)return f.subarray(_,_+A);let P=i.get(S);return P!==void 0?b(P,_,A):k(S,_,A)}},unusedTensors:[...n.keys()].filter(S=>!a.has(S)),convertedParts:[...i.keys()].sort((S,_)=>S-_)}};var Z5=/^[A-Za-z0-9_-][A-Za-z0-9._-]*$/,J5=(e,t)=>{let n=e.split("/");if(n.length!==2||!n.every(r=>Z5.test(r)))throw new Error(`${t}: repo '${e}' is not an HF 'owner/name' (exactly 2 segments, allowed characters [A-Za-z0-9._-], no leading dot)`)},eD=(e,t,n)=>{let r=typeof e=="string"?e:e?.repo;if(e===void 0||typeof r!="string"||r.length===0)throw new Error(`${t}: repo is required (there is no default source) \u2014 pass { repo: "owner/name", revision: "<40-digit commit SHA>" }, or `+(n===void 0?"pass a repo name string (= tracks main)":`pass ${n}, which this package version verified`));return J5(r,t),typeof e=="string"?{repo:r}:e},gi=(e,t,n)=>sl(e)?e:eD(e,t,n);var tD=e=>{let t=0;for(let n=1;n<e.source.partCount;n+=1)t=Math.max(t,e.source.partLength(n));return t},qb=(e,t)=>({graph:t.graph,createSession:(n,r={})=>t.createContainerSession(n,r),assets:Object.fromEntries(Object.entries(e.model?.assets??{}).map(([n,r])=>[n,r.role])),asset:n=>e.asset(n),estimate:n=>t.estimate(n),maxPartBytes:tD(e)}),lP=(e,t)=>n=>{let r=t.get(n);if(r===void 0)throw new Error(`${e}: component '${n}' is not open (open components: ${[...t.keys()].join(" / ")})`);return r},nD=/^\d+$/,rD=(e,t)=>{let n=`${t}[`,r=0;for(let o of e)!o.startsWith(n)||!o.endsWith("]")||nD.test(o.slice(n.length,-1))&&(r+=1);return r},oD=(e,t,n)=>{let r=i=>t.includes(i),o=[];for(let i=0;r(`${n}[${i}]`);i+=1)o.push(`${n}[${i}]`);let a=rD(t,n),s=` (keys present: ${t.join(" / ")})`;if(r(n)){if(a>0)throw new Error(`${e}: component '${n}' arrived under both the single-form key and split-form keys ('${n}[0]' etc.) (exactly one of the two MUST be used \u2014 ${a} indexed keys)${s}`);return{kind:"bytes",key:n}}if(a===0)throw new Error(`${e}: component '${n}' has no container (single form: '${n}'; split form: '${n}[0]' onwards in index order)${s}`);if(o.length===0)throw new Error(`${e}: the part indexes of component '${n}' do not start at [0] ('${n}[0]' is missing / ${a} indexed keys)${s}`);if(a!==o.length)throw new Error(`${e}: the part indexes of component '${n}' are not contiguous from [0] (${o.length} contiguous / ${a} indexed keys)${s}`);return{kind:"parts",keys:o}},uP=async(e,t,n,r)=>{let o=Object.keys(t),a=new Map;for(let s of r){let i=oD(e,o,s),d=i.kind==="bytes"?{kind:"bytes",bytes:new Uint8Array(n(i.key))}:{kind:"parts",parts:i.keys.map(l=>new Uint8Array(n(l)))},c=await ho(d);a.set(s,qb(c,Xc(c,s)))}return lP(e,a)},aD=(e,t)=>{let n=new Map,r=(a,s)=>{for(let i of s)n.set(pP(a,i),i.size)};for(let{loaded:a,refs:s}of e)r(a,s);if(t===void 0)return{count:r,onProgress:void 0};let o=new Map;return{count:r,onProgress:a=>{o.set(Kb(a.repo,a.revision,a.path),a.fileLoaded);let s=0;for(let d of o.values())s+=d;let i=0;for(let d of n.values())i+=d;t({...a,loaded:s,total:i})}}},Kb=(e,t,n)=>JSON.stringify([e??"",t??"",n]),pP=(e,t)=>t.repo!==void 0&&t.revision!==void 0?Kb(t.repo,t.revision,t.path):Kb(e.repo,e.revisionSha,t.path),zb=e=>e.filter(t=>t.size>0),fP=async(e,t,n)=>{let r=new Map;for(let o of e){let a=r.get(o.loaded)??new Map;for(let s of t(o)){let i=pP(o.loaded,s);a.has(i)||a.set(i,s)}r.set(o.loaded,a)}for(let[o,a]of r)a.size>0&&await Sb(o,[...a.values()],n)},mP=async(e,t,n,r,o,a={})=>await sD(await Vb(e,t,n,r,o,a)),Vb=async(e,t,n,r,o,a={})=>{let{components:s={},converted:i={},...d}=a;for(let k of Object.keys(s))if(!r.includes(k))throw new Error(`${e}: '${k}' in components is not a component of this family (replaceable roles: ${r.join(" / ")})`);for(let k of Object.keys(i))if(!r.includes(k)||Object.hasOwn(s,k))throw new Error(`${e}: component '${k}' cannot be converted from a tensor list (${Object.hasOwn(s,k)?"it is replaced by components":"not a component of this family"})`);let c=[];for(let k of r){let x=Object.hasOwn(n.containers,k)?n.containers[k]:void 0;if(x===void 0)throw new Error(`${e}: the container of component '${k}' is not in the manifest (components of selection ${n.model} / ${n.quant}: ${Object.keys(n.containers).join(" / ")})`);let v=Object.hasOwn(i,k)?i[k]:void 0;if(v!==void 0){c.push({key:k,loaded:t,container:v.container,converted:v});continue}let S=Object.hasOwn(s,k)?s[k]:void 0;if(S===void 0){c.push({key:k,loaded:t,container:x});continue}let _=`${e} components['${k}']`,{onProgress:A,...P}=d,C=await Qa(gi(S.source,_),P),{containers:G}=li(C.manifest,{...S.model===void 0?{}:{model:S.model},...S.quant===void 0?{}:{quant:S.quant},weights:[k]}),M=Object.hasOwn(G,k)?G[k]:void 0;if(M===void 0)throw new Error(`${_}: the referenced manifest has no container for component '${k}'`);if(M.descriptor.graph.sha256!==x.descriptor.graph.sha256)throw new Error(`${_}: the graph descriptor does not match the manifest's declaration (only a component whose graph descriptor sha256 is identical can be replaced \u2014 declared ${x.descriptor.graph.sha256} / replacement ${M.descriptor.graph.sha256})`);c.push({key:k,loaded:C,container:M})}let l=aD([...c.map(k=>({loaded:k.loaded,refs:zb(k.converted===void 0?k.container.parts:k.container.parts.slice(0,1))})),{loaded:t,refs:Object.values(n.assets)}],d.onProgress),u={...d,...l.onProgress===void 0?{}:{onProgress:l.onProgress}},{onProgress:p,signal:f,...m}=u;await fP(c,k=>[k.container.parts[0]],u);let g=new Map,y=new Map;for(let k of c){u.signal?.throwIfAborted();let x=xb(k.loaded,k.container,m),v=await ho({kind:"source",source:x},k.container.descriptor);if(k.converted===void 0){g.set(k.key,qb(v,Xc(v,k.key))),y.set(k,zb(k.container.parts.slice(1)));continue}let{float16Codec:S}=k.converted,_=S===void 0?{}:{float16Codec:S};await k.converted.checkPlan(await Wb(x,_));let A=await jb({target:x,tensors:k.converted.tensors,..._,...k.converted.retainEncoded===!0?{retainEncoded:!0}:{}}),P=await ho({kind:"source",source:A.source});g.set(k.key,qb(P,Xc(P,k.key)));let C=new Set(A.convertedParts),G=zb(k.container.parts.filter((M,O)=>O>0&&!C.has(O)));l.count(k.loaded,G),y.set(k,G)}let h=lP(e,g),b=await o(h);return{open:h,admitted:b,rest:{loaded:t,selection:n,seats:c,weightParts:y,hubOptions:u}}},sD=async e=>{let{open:t,admitted:n,rest:r}=e,{loaded:o,selection:a,seats:s,weightParts:i,hubOptions:d}=r;await fP(s,l=>i.get(l)??[],d);let c=Object.keys(a.assets).length===0?{}:await vb(o,a.assets,d);return{open:t,assets:c,admitted:n}};var Nf=e=>({...e.signal===void 0?{}:{signal:e.signal},...e.headers===void 0?{}:{headers:e.headers},...e.onCacheError===void 0?{}:{onCacheError:e.onCacheError},...e.onRetry===void 0?{}:{onRetry:e.onRetry},...e.fetch===void 0?{}:{fetch:e.fetch},...e.caches===void 0?{}:{caches:e.caches}});var gP=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),iD=(e,t)=>{let n=i=>{throw new en(`${t}: device${i} (the facts deviceFacts(gpu) of @karume/runtime reads: features and wgslLanguageFeatures arrays of strings, subgroupLanesLinear a boolean, limits.maxComputeWorkgroupStorageSize a positive integer)`)},r=(i,d)=>{if(Array.isArray(i)){let c=i,l=c.filter(u=>typeof u=="string");if(l.length===c.length)return l}return n(`.${d} must be an array of strings`)};if(!gP(e))return n(" must be an object");let{limits:o,subgroupLanesLinear:a}=e;if(typeof a!="boolean")return n(".subgroupLanesLinear must be a boolean");if(!gP(o))return n(".limits must be an object");let s=o.maxComputeWorkgroupStorageSize;return typeof s!="number"||!Number.isSafeInteger(s)||s<=0?n(".limits.maxComputeWorkgroupStorageSize must be a positive integer"):{features:r(e.features,"features"),wgslLanguageFeatures:r(e.wgslLanguageFeatures,"wgslLanguageFeatures"),subgroupLanesLinear:a,limits:{maxComputeWorkgroupStorageSize:s}}},Gf=e=>({...e.model===void 0?{}:{model:e.model},...e.quant===void 0?{}:{quant:e.quant}}),hP=async(e,t,n,r,o)=>{V4(r,e);let a=r.device===void 0?void 0:iD(r.device,e),s=gi(t,e,n),i=Nf(r),d=await Qa(s,i),{selection:c,componentKeys:l,admit:u}=await o(d,Gf(r)),{admitted:p}=await Vb(e,d,c,l,u,{...i,...r.components===void 0?{}:{components:r.components}});return eP(c,p.judged,a)};var yP=async e=>{let t=[];for(let n of e)try{await n()}catch(r){t.push(r)}if(t.length===1)throw t[0];if(t.length>1)throw new AggregateError(t,`dispose: ${t.length} clean-up steps failed`)};var Mf=async(e,t,n,r,o)=>{let a=await t.createSession(e,n),s;try{return await o(async d=>{let c=await a.run(d);return r!==void 0&&r(a.diagnostics()),c},a)}catch(i){throw s={error:i},i}finally{await yP([()=>{if(s!==void 0)throw s.error},()=>a.dispose()])}};var Hb=(e,t,n,r)=>{if(!Object.hasOwn(n,r))throw new Error(`${e}: asset '${r}' is missing (the manifest's ${t} needs ${r}) (keys present: ${Object.keys(n).join(" / ")})`);let o=n[r];if(o.byteOffset!==0||o.byteLength!==o.buffer.byteLength)throw new Error(`${e}: the bytes of asset '${r}' do not cover the whole buffer (byteOffset ${o.byteOffset} / byteLength ${o.byteLength} / buffer ${o.buffer.byteLength})`);return o.buffer};var bP=(e,t,n,r)=>{let o=Hb(e,t,n,r),a;try{a=new TextDecoder("utf-8",{fatal:!0}).decode(o)}catch(s){throw new Error(`${e}: asset '${r}' cannot be read as UTF-8`,{cause:s})}try{return JSON.parse(a)}catch(s){throw new Error(`${e}: asset '${r}' cannot be read as JSON`,{cause:s})}};var EP="text_encoder",Xb="front",Zb="voice",wP="tokenizer",kP="symbols",$P="style_vectors",vP="speaker_embeddings",Df=[Xb,Zb,EP],SP=4,Qb=(e,t)=>Hb("sbv2","weights / assets",e,t),dD=e=>uP("sbv2",e,t=>Qb(e,t),Df),xP=(e,t)=>bP("sbv2","weights / assets",e,t),cD=(e,t,n)=>{let r=e.graph.inputs.find(a=>a.name===t);if(r===void 0)throw new Error(`Graph input '${t}' does not exist`);let o=r.shape[n];if(typeof o!="number")throw new Error(`Graph input '${t}' axis ${n} is not a static dimension (${String(o)})`);return o},yl=(e,t)=>cD(e,t,1),hi=(e,t)=>{if(e.dtype!=="f32")throw new Error(`${t}: not f32 (${e.dtype})`);return e.data},ml=(e,t)=>({dtype:"f32",shape:[...t],data:e}),gl=(e,t)=>({dtype:"i32",shape:[...t],data:Int32Array.from(e)}),_P=e=>new Float32Array(e).fill(1),hl=(e,t,n)=>{let r=e.graph.outputs[n];if(r===void 0)throw new Error(`Graph output ${n} does not exist (there are only ${e.graph.outputs.length})`);let o=t[r];if(o===void 0)throw new Error(`Graph output ${n} ('${r}') is missing from the run results`);return o},Yb=(e,t)=>{let n=e.onRunDiagnostics;return n===void 0?void 0:r=>n(t,r)},AP=(e,t,n,r)=>{if(e.rows!==t.size)throw new Error(`sbv2.Pipeline: asset '${n}' has ${e.rows} rows, which differs from the ${t.size} entries of pipelineConfig (${[...t.keys()].join(" / ")}) \u2014 the row index is the physical row of the table itself`);if(e.cols!==r)throw new Error(`sbv2.Pipeline: asset '${n}' has ${e.cols} columns, which differs from the graph input's ${r}`)},lD=e=>{if(e.graph.outputs.length!==SP)throw new Error(`sbv2.Pipeline: front has ${e.graph.outputs.length} graph outputs (exactly ${SP} are required: logw_sdp / logw_dp / m_p / logs_p)`)},uD=(e,t,n)=>{let r=Cb(e.graph.outputs,n),o=e.graph.values[r];if(o===void 0)throw new Error(`sbv2.Pipeline: text_encoder output '${r}' is not declared in graph.values`);let a=o.shape.at(-1);if(typeof a!="number")throw new Error(`sbv2.Pipeline: the last axis of text_encoder output '${r}' is not a static dimension (${String(a)})`);let s=yl(t,"bert");if(a!==s)throw new Error(`sbv2.Pipeline: text_encoder output '${r}' has width ${a}, which differs from the width of front's graph input 'bert', ${s} (text_encoder and front assume different BERTs)`)},RP=(e,t,n)=>{let r=e.get(t);if(r===void 0)throw new xe(`${n} '${t}' is not in the manifest (available: ${[...e.keys()].join(" / ")})`);return r},Lf=(e,t)=>{if(!Number.isFinite(e))throw new xe(`${t} ${e} is not a finite number`);return e},pD=e=>{try{Ef(e)}catch(t){throw t instanceof en?new xe(t.message,{cause:t}):t}},fD=(e,t)=>{if(e>t)throw new xe(`sbv2.Pipeline: token count ${e} exceeds the distribution's maximum maxTokens=${t} (split the text into shorter parts and synthesise each)`)},mD=(e,t)=>{if(e>t)throw new xe(`sbv2.Pipeline: phoneme count ${e} exceeds the distribution's maximum maxTokens=${t} (split the text into shorter parts and synthesise each)`)},gD=(e,t,n)=>{if(e.every(Number.isFinite))return;let r=`noiseScaleW ${t} makes z_noise non-finite in f32`;throw n?new xe(`sbv2.Pipeline: ${r} (pass a smaller value)`):new Error(`sbv2.Pipeline: pipelineConfig.defaults: ${r}`)},hD=(e,t)=>{if(e.data.length!==e.dim*e.columns)throw new Error(`The ${e.columns} columns \xD7 dim ${e.dim} written by the BERT expansion do not match the allocated ${e.data.length} elements (the tile walk is broken)`);if(e.columns!==t)throw new Error(`BERT expansion length ${e.columns} differs from the phoneme count ${t}`)},yD={[Xb]:{receives:"all"},[Zb]:{receives:"all"}},OP=(e,t,n)=>{let r=n.model??e.defaultModel;if(!Object.hasOwn(e.models,r))throw new Error(`sbv2.Pipeline: model '${r}' is not in the manifest (available: ${e.available.models.join(" / ")})`);let o=e.models[r],{name:a,major:s}=o.pipeline;if(a!==Af)throw new Error(`sbv2.Pipeline: the manifest pipeline is '${a}/${s}' ('${Af}/${Rf}' is required)`);if(s!==Rf)throw new Error(`sbv2.Pipeline: pipeline '${a}/${s}' has an unsupported major (this implementation reads ${Af}/${Rf})`);let i=u4(o.pipelineConfig),d=n.quant??o.defaultQuant;if(!Object.hasOwn(o.quants,d))throw new Error(`sbv2.Pipeline: quant '${d}' is not in the manifest (available: ${o.available.quants.join(" / ")})`);let c=o.quants[d];for(let f of Df)t(f);let l=z4(yD,t,Df),u=Y4(l,c.session,{},`sbv2.Pipeline: quant '${d}'`),p=D4(c.gpuFeatures,u);return n.gpu!==void 0&&(Cf(c.requiredLimits,n.gpu.limits,`sbv2.Pipeline: quant '${d}'`),Hc(n.gpu,u)),{config:i,quantName:d,quant:c,sessionOptions:u,gpuFeatures:p,judged:{receivers:l,declared:c.session}}},PP=(e,t)=>({selection:li(e.manifest,Gf(t)),componentKeys:Df,admit:n=>OP(e.manifest,n,t)}),BP=async(e,t,n,r={})=>{let{config:o,quantName:a,quant:s,sessionOptions:i,gpuFeatures:d}=e,c=n(Xb),l=n(Zb),u=n(EP),p=S4(xP(t,kP),kP),f=B4(xP(t,wP),wP),m=Rb(Qb(t,$P),p4),g=Rb(Qb(t,vP),f4);AP(m,o.styles,$P,yl(c,"style_vec")),AP(g,o.speakers,vP,yl(c,"g")),lD(c),uD(u,c,p.bertHiddenFromEnd);let y=yl(l,"g");if(y!==g.cols)throw new Error(`sbv2.Pipeline: the width ${y} of voice's graph input 'g' differs from the speaker table's column count ${g.cols} (front / voice require different speaker embeddings)`);let h=r.gpu??await wu(F4(d)),b=r.gpu===void 0;try{W4(i,s.requiredLimits,h,`sbv2.Pipeline: quant '${a}'`)}catch(k){throw b&&h.destroy(),k}return{gpu:h,ownsGpu:b,config:o,rules:p,tokenizer:f,styles:m,speakers:g,textEncoder:u,front:c,voice:l,sessionOptions:i,...r.onRunDiagnostics===void 0?{}:{onRunDiagnostics:r.onRunDiagnostics}}},bD=async(e,t,n={})=>await BP(OP(e.manifest,t,n),e.assets,t,n),wD=e=>{e.ownsGpu&&e.gpu.destroy()},kD=async(e,t,n={})=>{if(t.moras.length===0&&t.leadingPunctuations.length===0)throw new xe("sbv2.Pipeline: the utterance is empty (no moras and no leadingPunctuations)");let r=e.config.defaults,o=n.speaker??r.speaker,a=n.style??r.style,s=n.styleWeight??r.styleWeight;Pb(s);let i={sdpRatio:Lf(n.sdpRatio??r.sdpRatio,"sdpRatio"),noiseScale:Lf(n.noiseScale??r.noiseScale,"noiseScale"),noiseScaleW:Lf(n.noiseScaleW??r.noiseScaleW,"noiseScaleW"),lengthScale:Lf(n.lengthScale??r.lengthScale,"lengthScale")};if(i.lengthScale<=0)throw new xe(`lengthScale ${i.lengthScale} is not positive`);let d=n.seed??0;pD(d);let c=RP(e.config.styles,a,"Style"),l=RP(e.config.speakers,o,"Speaker"),u=A4(t,e.tokenizer,e.rules),p=u.ids.phoneIds.length,f=u.inputIds.length;fD(f,e.config.maxTokens),mD(p,e.config.maxTokens);let m=new Of(d),g=m.normals(2*p,i.noiseScaleW);gD(g,i.noiseScaleW,n.noiseScaleW!==void 0);let y=await Mf(e.gpu,e.textEncoder,{},Yb(e,"text_encoder"),async O=>{let I=$4(f,e.rules.bertRelPos.positionBuckets,e.rules.bertRelPos.maxPosition),U=await O({input_ids:gl(u.inputIds,[1,f]),attention_mask:gl(u.inputIds.map(()=>1),[1,f]),c2p_pos:I.c2pPos,p2c_pos:I.p2cPos}),ee=Cb(e.textEncoder.graph.outputs,e.rules.bertHiddenFromEnd),he=U[ee];if(he===void 0)throw new Error(`text_encoder output '${ee}' does not exist`);return{name:ee,data:hi(he,`text_encoder output '${ee}'`)}}),h=R4(y.data,f,u.word2ph);hD(h,p);let b=g4(e.styles.data,e.styles.rows,e.styles.cols,c,s),k=h4(e.speakers.data,e.speakers.rows,e.speakers.cols,l),x=_P(p),v=await Mf(e.gpu,e.front,e.sessionOptions,Yb(e,"front"),async O=>{let I=await O({x:gl(u.ids.phoneIds,[1,p]),x_mask:ml(x,[1,1,p]),tone:gl(u.ids.toneIds,[1,p]),language:gl(u.ids.languageIds,[1,p]),bert:ml(h.data,[1,yl(e.front,"bert"),p]),style_vec:b,g:k,z_noise:ml(g,[1,2,p])}),U=hl(e.front,I,2);return{logwSdp:hi(hl(e.front,I,0),"front logw_sdp"),logwDp:hi(hl(e.front,I,1),"front logw_dp"),mP:hi(U,"front m_p"),logsP:hi(hl(e.front,I,3),"front logs_p"),channels:U.shape[1]}}),S=C4(v.logwSdp,v.logwDp,x,i.sdpRatio,i.lengthScale,e.config.maxFrames),_=v.channels,A=m.normals(_*S.totalFrames),P=T4(v.mP,v.logsP,S.expandIdx,_,A,i.noiseScale),C=I4(S.totalFrames),G=await Mf(e.gpu,e.voice,e.sessionOptions,Yb(e,"voice"),async O=>{let I=await O({z_p:ml(P,[1,_,S.totalFrames]),y_mask:ml(_P(S.totalFrames),[1,1,S.totalFrames]),g:k,idx_k:C.idxK,valid:C.valid});return hi(hl(e.voice,I,0),"voice waveform output")}),M=S.totalFrames*e.rules.hopLength;if(G.length!==M)throw new Error(`Waveform length ${G.length} differs from hopLength\xD7Ty(${M})`);for(let O of G)if(!Number.isFinite(O))throw new Error("The waveform contains non-finite values");return{sampleRate:e.rules.samplingRate,audio:G,trace:{input:u,speaker:o,style:a,styleWeight:s,knobs:i,seed:d,bertHiddenOutput:y.name,xMask:x,zNoise:g,wCeil:S.wCeil,zpNoise:A,channels:_,frames:S.totalFrames}}},Ff=class e{#e;#t=N4();#n;constructor(t){this.#e=t}static async fromPretrained(t,n={}){let r=gi(t,"sbv2.Pipeline.fromPretrained",'SOURCES["sbv2-jvnv"] (@karume/models/sbv2)'),o=Nf(n),a=await Qa(r,o),s={...n.gpu===void 0?{}:{gpu:n.gpu},...Gf(n),...n.onRunDiagnostics===void 0?{}:{onRunDiagnostics:n.onRunDiagnostics}},{selection:i,componentKeys:d,admit:c}=PP(a,s),{admitted:l,assets:u,open:p}=await mP("sbv2.Pipeline.fromPretrained",a,i,d,async f=>{let m=await c(f);return await U4(m.quant.requiredLimits,s.gpu,`sbv2.Pipeline: quant '${m.quantName}'`),m},{...o,...n.onProgress===void 0?{}:{onProgress:n.onProgress},...n.components===void 0?{}:{components:n.components}});return new e(await BP(l,u,p,s))}static async sessionSettingChoices(t,n={}){return await hP("sbv2.Pipeline.sessionSettingChoices",t,'SOURCES["sbv2-jvnv"] (@karume/models/sbv2)',n,PP)}static async fromAssets(t,n={}){return new e(await bD(t,await dD(t.assets),n))}async generate(t,n={}){if(this.#n!==void 0)throw new Error("sbv2.Pipeline: cannot generate after dispose");return await this.#t(async()=>{let{sampleRate:r,audio:o}=await kD(this.#e,t,n);return{sampleRate:r,data:o}})}dispose(){return this.#n??=this.#t(()=>wD(this.#e)),this.#n}[Symbol.asyncDispose](){return this.dispose()}};var $D=(e,t,n)=>{if(!Number.isInteger(e)||e<0)throw new xe(`${n}.accentNucleus = ${e} is not a non-negative integer (0 = flat, a 1-origin nucleus position, the mora count = tail-high)`);let r=Math.min(e,t);return r===0?Array.from({length:t},(o,a)=>a===0?0:1):r===1?Array.from({length:t},(o,a)=>a===0?1:0):Array.from({length:t},(o,a)=>a>=1&&a+1<=r?1:0)},vD=e=>e==="cl"?"q":e,CP=e=>{let t=[...e.result.leadingPunctuations],n=[];for(let[r,o]of e.result.accentPhrases.entries()){let a=$D(o.accentNucleus,o.moras.length,`accentPhrases[${r}]`);for(let[i,d]of o.moras.entries())n.push({kana:d.kana,...d.consonant===void 0?{}:{consonant:d.consonant},vowel:vD(d.vowel),tone:a[i]});if(o.punctuations.length===0)continue;let s=n[n.length-1];if(s===void 0){t.push(...o.punctuations);continue}s.punctuations=[...s.punctuations??[],...o.punctuations]}return{leadingPunctuations:t,moras:n,words:e.words.map(r=>({surface:r.surface,phones:[...r.phones]}))}};export{Ff as Pipeline,l4 as SOURCES,gk as analyzeWithWords,YE as getDictionary,CP as toUtterance};
