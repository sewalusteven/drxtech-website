import {createRouter, createWebHistory} from "vue-router";
import MainLayout from "./layouts/MainLayout.vue";
import Home from "./pages/Home.vue";
import Services from "./pages/Services.vue";
import About from "./pages/About.vue";
import Contact from "./pages/Contact.vue";

export const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: "/",
            component: MainLayout,
            children: [
                {
                    path: "",
                    name: "home",
                    component: Home
                },
                {
                    path:"services",
                    name:"services",
                    component: Services
                },
                {
                    path: "about",
                    name: "about",
                    component: About
                },
                {
                    path: "contact",
                    name: "contact",
                    component: Contact
                }
            ]
        }
    ]
})