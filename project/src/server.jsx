import express from "express";
import cors from "cors";
import { supabase } from './supabasejs";
import {resend} from "./"resend.js"
const app =express();
app.use(cors());
app.use(express.json())