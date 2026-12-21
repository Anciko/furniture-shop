import { useParams } from "react-router";

function BlogDetailPage() {
  const {blogId} = useParams();
  return <div>Blog Detail Page { blogId } </div>;
}

export default BlogDetailPage;
