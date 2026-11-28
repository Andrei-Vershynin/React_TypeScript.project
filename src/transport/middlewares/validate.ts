import type { RequestHandler } from "express";
import type { ZodError, ZodType } from "zod";
import type { ValidationIssue } from "../dto/common";

interface RequestSchemas{
    params?: ZodType,
    body?: ZodType,
    query?: ZodType,
}

function toIssues(error: ZodError): ValidationIssue[]{
    return error.issues.map((issue) => {
        return {
            path: issue.path.map(String).join("."),
            message: issue.message
        }
    })
}

export function validate(
    schemas: RequestSchemas
): RequestHandler {
    return (req, res, next) => {
        if (schemas.params){
            const result = schemas.params.safeParse(req.params)
            if(!result.success){
                res.status(400).json({
                    message: "INVALID ROUTE PARAMETERS",
                    errors: toIssues(result.error)
                })
                return
            }
            req.params = result.data as {}
        }
        if(schemas.query){
            const result = schemas.query.safeParse(req.query)
            if(!result.success){
                res.status(400).json({
                    message: "INVALID QUERY PARAMETERS",
                    errors: toIssues(result.error)
                })
                return
            }
            Object.defineProperty(req, "query", {
                value: result.data,
                writable: true,
                configurable: true,
                enumerable: true
            })
        }
        if(schemas.body){
            const result = schemas.body.safeParse(req.body)
            if(!result.success){
                res.status(422).json({
                    message: "INVALID REQUEST BODY",
                    errors: toIssues(result.error)
                })
                return
            }
            req.body = result.data
        }
        next()
    }
}