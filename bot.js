const {Telegraf}=require('telegraf')
const apicall=require('./gemini')
const dotenv=require('dotenv')
dotenv.config()

if(!process.env.BOTTOKEN){
  console.error('BOTTOKEN is not set')
  process.exit(1)
}

const bot=new Telegraf(process.env.BOTTOKEN)
bot.start((ctx)=>{
ctx.reply('Hi,I am kle support bot')
})

bot.command('location',(ctx)=>{
ctx.replyWithLocation(15.5553,73.7517)
})
bot.on('text',async (ctx)=>{
  try{
    let response= await apicall(ctx.message.text);
    await ctx.reply(response || 'Sorry, I have no answer for that.')
  }catch(err){
    console.error('Gemini error:',err)
    await ctx.reply('Sorry, something went wrong. Please try again later.')
  }
})

bot.catch((err)=>{
  console.error('Bot error:',err)
})

// Render sets RENDER_EXTERNAL_URL and PORT for web services.
// There we use a webhook (Render needs an open port); locally we use long polling.
const domain=process.env.RENDER_EXTERNAL_URL || process.env.WEBHOOK_DOMAIN
const launch= domain
  ? bot.launch({
      webhook:{
        domain,
        port:Number(process.env.PORT) || 3000,
        // answers Render's health checks and any other non-Telegram request
        cb:(req,res)=>{ res.statusCode=200; res.end('ok') },
      },
    })
  : bot.launch()

launch.catch((err)=>{
  console.error('Failed to start bot:',err)
  process.exit(1)
})
console.log(domain ? `bot is started (webhook on ${domain})` : 'bot is started (polling)')

process.once('SIGINT',()=>bot.stop('SIGINT'))
process.once('SIGTERM',()=>bot.stop('SIGTERM'))
