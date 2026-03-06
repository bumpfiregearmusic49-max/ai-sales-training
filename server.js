import express from "express"
import OpenAI from "openai"

const app=express()

app.use(express.json())

const openai=new OpenAI({
apiKey:process.env.OPENAI_API_KEY
})

app.post("/api/score",async(req,res)=>{

const conversation=req.body.conversation

const prompt=`接客を100点満点で評価`

const completion=await openai.chat.completions.create({
model:"gpt-4o-mini",
messages:[{role:"user",content:prompt}]
})

res.json({
result:completion.choices[0].message.content
})

})

app.listen(3000)