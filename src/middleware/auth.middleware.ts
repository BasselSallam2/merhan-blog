import type { tokenDecode } from "@modules/Auth/auth.interface";
import { ErrorRes } from "@shared/responces/errors.responces";
import { getEnv } from "@utils/envHelper";
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import type { IUser } from "@modules/Users/users.interface";
import type { Types } from "mongoose";
import { devLogger } from "@utils/devLogger";
import asyncHandler from "express-async-handler";
import { userModel } from "@modules/Users/users.schema";
import type { IROLE } from "@modules/Roles/role.interface";
import { ApiError } from "@utils/errorsHandlers/ApiError.handler";

const getToken = (req: Request) => {
	if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
		return req.headers.authorization.split(" ")[1];
	} else {
		ErrorRes.tokenNotFound();
	}
};

const verifyToken = (token: string) => {
	try {
		return jwt.verify(token, getEnv("JWT_SECRET_KEY"));
	} catch (error) {
		devLogger(error);
		ErrorRes.invalidToken();
	}
};

export const protect = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
	const token = getToken(req);
	const decoded = verifyToken(token) as tokenDecode;
	const user = (await userModel.findById(decoded.id)) as IUser;
	if (!user) next(ErrorRes.userNotFound());
	if (!user.active) next(ErrorRes.userNotActive());
	if (user.deleted) next(ErrorRes.userDeleted());
	const userWithRole = (await user.populate("role")) as IUser & { role: IROLE };
	req.user = { id: user._id as Types.ObjectId, role: userWithRole.role as IROLE };
	next();
});

export const allowedTo = (...permissions: string[]) =>
	asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
		const userPermissions = req.user.role.permissions;
		if (!userPermissions) {
			return next(new ApiError("User has no permissions", 401));
		}
		const hasPermission = permissions.every((p) => userPermissions.includes(p));
		if (!hasPermission) {
			return next(new ApiError("You are not authorized to perform this action", 403));
		}

		next();
	});
