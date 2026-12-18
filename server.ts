import express from 'express'
import {MongoClient} from 'mongodb'
import {access} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {profile,english} from './profile.js'

if (process.argv.includes('--production')) process.env.NODE_ENV = 'production'

const app = express()
const mongo = process.env.MONGODB_URI
  ? new MongoClient(process.env.MONGODB_URI,{serverSelectionTimeoutMS:2500})
  : null
const profiles = mongo?.db().collection<typeof profile & {_id:string}>('profiles')
app.get('/api/profile',async (req,res)=>{
  const pt = req.query.lang==='pt'
  const fallback = pt ? profile : english
  if(profiles){
    try{
      const data = await profiles.findOneAndUpdate({_id:pt?'main':'en'},{$setOnInsert:fallback},
        {upsert:true,returnDocument:'after',projection:{_id:0}})
      if(data){ res.json(data); return }
    }catch{ console.warn('MongoDB indisponível. A usar perfil local.') }
  }
  res.json(fallback)
})
if(process.env.NODE_ENV==='production') {
  const dist = new URL('./dist/',import.meta.url)
  await access(new URL('index.html',dist)).catch(()=>{
    throw new Error('Production build missing. Run npm run build before npm start.')
  })
  app.use(express.static(fileURLToPath(dist)))
} else {
  const {createServer}=await import('vite')
  app.use((await createServer({server:{middlewareMode:true}})).middlewares)
}
app.listen(Number(process.env.PORT||3000),'0.0.0.0')
