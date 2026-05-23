import { NextRequest, NextResponse } from "next/server";




export function GET (req:NextRequest){
    return NextResponse.json({
        message:'success',
        data:[
            {name:'Brand1',image:'path of the image',id:'12345'},
            {name:'Brand2',image:'path of the image',id:'12345'},
            {name:'Brand3',image:'path of the image',id:'12345'},
            {name:'Brand4',image:'path of the image',id:'12345'}
        ],
        results:4
    })
}
export async function POST(req:NextRequest){
    return NextResponse.json({})
}