import { z } from "zod";

import type { CategoriesAPIResponseSchema } from "../utils/recipies-schema";


export type Categories =  z.infer<typeof CategoriesAPIResponseSchema>;