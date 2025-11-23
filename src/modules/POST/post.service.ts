import GenericService from "@shared/generic.service";
import type { IPOST } from "./post.interface";
import { postModel } from "./post.schema";

export class PostService extends GenericService<IPOST> {
	constructor() {
		super(postModel);
	}

	

}

export default new PostService();
