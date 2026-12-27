import {pdf} from 'pdf-to-img';import fs from 'fs';for(let i=1;i<=8;i++){const d=await pdf(`../t/p${i}.pdf`,{scale:2.4});for await(const im of d){fs.writeFileSync(`../t/p${i}.png`,im);break}}
