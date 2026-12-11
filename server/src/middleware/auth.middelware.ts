
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const isAuth = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    try {
        // 1. Get token from cookie
        const token = req.cookies?.token;

        if (!token) {
            res.status(401).json({
                success: false,
                message: "Authentication required",
            });
            return;
        }

        // 2. Get JWT secret
        const secret = process.env.JWT_SECRET;

        if (!secret) {
            throw new Error("JWT_SECRET is missing");
        }

        // 3. Verify token
        const decoded = jwt.verify(token, secret);

        if (
            typeof decoded === "string" ||
            typeof decoded.organizationId !== "string"
        ) {
            res.status(401).json({
                success: false,
                message: "Invalid authentication token",
            });
            return;
        }

        // 4. Attach organization ID to request
        req.organizationId = decoded.organizationId;

        // 5. Allow request to continue
        next();

    } catch (error) {
        res.status(401).json({
            success: false,
            message: "Invalid or expired token",
        });
    }
};

export default isAuth;
