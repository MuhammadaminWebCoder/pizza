import axios from "axios"
import { API } from "./getEnv"

export const instance = () => axios.create({baseURL:"http://localhost:5000"})
