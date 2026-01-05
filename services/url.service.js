import { eq } from 'drizzle-orm';
import db from '../db/index.js'
import { usersTable } from '../models/user.model.js';
import { urlsTable } from '../models/url.model.js';


   export async function urlShortnerService(code,url,userId) {
    const [result] =  await db.insert(urlsTable).values({
    shortCode: code ?? nanoid(6),
    targetUrl:url,
    userId:userId
   }).returning({id:urlsTable.id,shortCode:urlsTable.shortCode,targetUrl:urlsTable.targetUrl})

    return result
}
