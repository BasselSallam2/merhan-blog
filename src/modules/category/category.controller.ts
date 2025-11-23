import GenericController from "@shared/generic.controller";
import categoryService from "./category.service";
import type { ICATEGORY } from "./category.interface";
import asyncHandler from "express-async-handler";
import { ErrorRes } from "@shared/responces/errors.responces";
import type { Request , Response } from "express";
import { Types } from "mongoose";
import { SucessRes } from "@shared/responces/success.responces";

class categoryController extends GenericController<ICATEGORY> {
	constructor() {
		super(categoryService);
	}

	getOneWithAncestors = asyncHandler(async (req: Request, res: Response) => {
		const { id } = req.params;
		if (!id || !Types.ObjectId.isValid(id)) return ErrorRes.documentNotFound();
		const result = await categoryService.getOneWithAncestors(id);
		SucessRes.success(res, "Fetched successfully", 200, result);
	});
}


	

export default new categoryController();
