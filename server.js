import express from 'express'
import { PrismaClient } from '@prisma/client'
import { PrismaClient } from '../generated/prisma/index.js';
import { prismaConfig } from '../prisma.config.js';

const prisma = new PrismaClient();


const app = express()
app.use(express.json())

const users = []

app.post('/users', (req, res) => {

    prisma.

    res.status(201).json(req.body)
})

app.get('/users', (req, res) => {
    res.status(200).json(users)
})

app.listen(3000)

/*
user: Smander
password: 6bgV7VXtAv22pKzs

*/