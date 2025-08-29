import AppLayout from "@/layouts/app-layout";
import { type BreadcrumbItem } from "@/types";
import {Head, Link, useForm} from "@inertiajs/react"
import React from "react";

const breadcrumbs : BreadcrumbItem[] = [
    {
        title:"Edit Post",
        href:`/posts/${post.id}/edit`,
    },
]

export default function EditPost({post}){
    const {data, setData,errors, put, reset, processing} = useForm({
        title: post.title,
        content: post.content,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('posts.update', post.id),{
            onSuccess: () => {
                reset();
            },
        });
    }
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Post" />
            <div className="flex justify-between items-center container ms-auto p-4 mb-6 ">
                <h1 className="text-2xl font-bold">Edit Post</h1>
                <Link href='/posts' className="bg-neutral-900 text-white py-2 px-4 rounded-lg hover:bg-neutral-700 
                    transition-colors duration-200">Back To Posts</Link>
            </div>
            <form onSubmit={submit} method="post">
                <div className="mb-4">
                    <label htmlFor="title" className="block text-lg font-medium text-gray-600" >Title</label>
                    <input type="text" name="title" id="title"
                    value={data.title} onChange={(e) => setData('title', e.currentTarget.value)}
                     className="mt-2 block w-full px-3 py-2 h-[30px] border
                     border-gray-300 rounded-md focus:ring-indigo-500 focus:outline-none
                      focus:border-indigo-500 shadow-sm"></input>
                </div>
                <div className="mb-4">
                    <label htmlFor="content" className="block text-lg font-medium text-gray-600">Content</label>
                    <textarea name="content" id="content"
                    value={data.content} onChange={(e)=> setData('content',e.currentTarget.value)}
                     className="mt-2 block w-full px-3 py-2 
                     border border-gray-300 rounded-md focus:ring-indigo-500 focus:outline-none
                     focus:border-indigo-500 shadow-sm max-w-auto"></textarea>
                </div>
                <div className="mb-4">
                    <button type="submit" className="bg-[rgb(34,134,58)] text-white cursor-pointer w-[150px] h-[40px]
                      rounded-md border border-transparent hover:border-2 hover:border-red hover:bg-green-900">
                        Edit Post
                    </button>
                </div>
            </form>
        </AppLayout>
    )
}