import axios from "axios";

const API=axios.create({
    baseURL:"https://intelligent-hotel-inventory-and-pro-one.vercel.app"
})
export default API