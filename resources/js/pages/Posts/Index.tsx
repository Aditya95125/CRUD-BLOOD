import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head,Link } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Posts',
        href: '/posts',
    },
];

export default function Posts({posts}) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Posts" />
            <div className='container ms-auto p-4'>
                
                <div className='flex justify-between items-center mb-6'>
                    <h1 className='text-2xl font-bold'>All Posts</h1>
                    <Link href='posts/create'
                    className='bg-neutral-900 text-white py-2 px-4 rounded-lg hover:bg-neutral-700 
                    transition-colors duration-200'
                    >Create Post</Link>
                </div>

                <div className='overflow-x-auto'>
                    <table className='w-full shadow-lg table-auto text-black bg-white dark:bg-neutral-800
                    rounded-lg' >
                        <thead >
                            <tr className='bg-neutral-50 dark:bg-neutral-50 rounded-lg'>
                                <th className='py-4 px-4 text-left'>ID</th>
                                <th className='py-4 px-4 text-left'>Title</th>
                                <th className='py-4 px-4 text-left'>Content</th>
                                <th className='py-4 px-4 text-left'>Created on</th>
                                <th className='py-4 px-4 text-left'>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                         {posts.map((post) => (
                            <tr key={post.id} className='border-b border-neutral-100 text-black
                            dark:border-neutral-800 dark:text-white' >
                                <td className='py-4 px-4'>{post.id}</td>
                                <td className='py-4 px-4'>{post.title}</td>
                                <td className='py-4 px-4'>{post.content}</td>
                                <td className='py-4 px-4'>{post.created_at}</td>
                                <td className='py-4 px-4'>
                                       <Link href={`/posts/${post.id}/edit`} className='bg-[rgb(10,10,10)]
                                       text-white px-5 py-2 rounded hover:bg-gray-600'>Edit</Link>
                                       <Link href={`/posts/${post.id}`}
                                       method='delete'
                                       as="button"
                                       onClick={(e) => {
                                        if(!confirm("Delete this post")){
                                            e.preventDefault();
                                        }
                                       }}
                                       className='bg-red-500 cursor-pointer ml-3
                                       text-white px-6 py-1 rounded hover:bg-red-900'>
                                        Delete
                                       </Link>
                                </td>
                            </tr>
                           ))}
                        </tbody>
                        
                    </table>
                </div>
            </div>
            
        </AppLayout>    
    );
}
