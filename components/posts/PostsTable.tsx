import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableCaption } from '@/components/ui/table'
import Link from 'next/link';
import posts from '@/data/posts';
import { Post } from '@/types/posts';

interface PostsTableProps {
    limit?: number;
    title?: string;

}

const PostsTable = ({ limit, title }: PostsTableProps) => {
    // Sort posts by date in descending order based on the 'date' field
    const sortedPost: Post[] = posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    const limitedPosts = limit ? sortedPost.slice(0, limit) : sortedPost;
    // filter posts to limite
    const filterPost = limit? sortedPost.slice(0, limit): sortedPost;

    return (
        <div className='mt-10'>
            <h3 className="text-2xl mb-4 font-semibold">
                {title ? title : 'posts'}
            </h3>
            <Table>
                <TableCaption>a list of recent post </TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>
                            Title

                        </TableHead>
                        <TableHead className='hidden md:table-cell'>
                            Author

                        </TableHead>
                        <TableHead className='hidden md:table-cell text-right'>
                            Date

                        </TableHead>
                        <TableHead>View</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filterPost.map((post) => (
                        <TableRow key={post.id}>
                            <TableCell>{post.title}</TableCell>
                            <TableCell className='hidden md:table-cell'>{post.author}</TableCell>
                            <TableCell className='text-right hidden md:table-cell'>{post.date}</TableCell>
                            <TableCell>
                                <Link href={`/posts/edit/${post.id}`}>
                                    <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 text-xs rounded'>

                                        Edit
                                    </button>
                                </Link>
                            </TableCell>


                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}

export default PostsTable;