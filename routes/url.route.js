import express from 'express';
import { shortenPostRequestBodySchema } from '../validations/request.validation.js';
import {db} from '../db/index.js'
import { urlsTable } from '../models/url.model.js';
import {nanoid} from 'nanoid'
import {ensureAuthenticated} from '../middleware/auth.middleware.js'
import { urlShortnerService } from '../services/url.service.js';
import { and, eq } from 'drizzle-orm';


const router = express.Router();

router.delete('/:id', ensureAuthenticated, async(req,res) => {
   const id  = req.params.id;
   await db.delete(urlsTable)
                       .where(and(eq(urlsTable.id,id)), and(urlsTable.userId,req.user.id));
        return res.status(200).json({deleted:true})
})

router.post('/shorten', ensureAuthenticated ,  async(req,res) => {
    const userId = req?.user?.id;

    const validationResult = await shortenPostRequestBodySchema.safeParseAsync(req.body);

    if(validationResult.error){
        return res.status(400).json({error:validationResult.error.format()})
    }

    const {url,code} = validationResult.data;
    
    const result = await urlShortnerService(code,url,userId,)

   return res.status(201).json({id:result.id,shortCode:result.shortCode,targetUrl:result.targetUrl})
})

router.get('/codes',ensureAuthenticated , async function(req,res){
    const codes = await db.select().from(urlsTable).where(eq(urlsTable.userId,req.user.id));

    return res.json({codes:codes})
})

router.get('/:shortCode', async function(req,res) {
    const code = req.params.shortCode;
    const [result] = await db.select({targetUrl:urlsTable.targetUrl}).from(urlsTable).where(eq(urlsTable.shortCode,code));
    if(!result){
        return res.status(404).json({error:'Invalid Url'})
    }
    return res.redirect(result.targetUrl)
})


export default router;