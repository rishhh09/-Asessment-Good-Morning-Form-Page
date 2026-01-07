import express from 'express'
import prisma from '../config/dbConnection.js';

export const submitData = async (req, res) => {
    try {
        const { name, email, number } = req.body;

        if (!name || !email || !number) {
            return res.status(404).json({ message: "Missing Payload." })
        }

        const user = await prisma.user.create({
            data: {
                name: name,
                email: email,
                number: number
            }
        })

        console.log("Created. ", user)
        res.status(201).json({ message: "user created successfully." })
        
    } catch (error) {
        if (error.code === 'P2002') {
            console.error("User already exists!");
        } else {
            console.error(error);
        }
        res.status(500).json({ message: "Error submitting data." })
    }
}

