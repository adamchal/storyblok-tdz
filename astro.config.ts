import { storyblok } from "@storyblok/astro";
import { defineConfig } from "astro/config";

export default defineConfig({
	integrations: [
		storyblok({
			accessToken: "dummy",
			components: {
				card: "storyblok/Card",
				text: "storyblok/Richtext",
			},
		}),
	],
});
