import { useParams } from "react-router-dom";
import Navbaar2 from "../Components/Navbaar2";
import Footer from "../Components/Footer";
import blog1 from "../assets/Blog1.jpg";
import blog2 from "../assets/Blog2.jpg";
import { blogsData } from '../data/blogData'

export default function BlogDetail() {
  const { slug } = useParams();

  const blog = blogsData.find((b) => b.slug === slug);

  if (!blog) return <p className="text-center py-20">Blog not found</p>;

  return (
    <>
      <Navbaar2 />

      <div className="max-w-8xl mx-auto px-4 md:px-6 py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10">
        
        {/* LEFT SIDEBAR */}
        <aside className="lg:col-span-3 space-y-6 md:space-y-8 order-2 lg:order-1">
          <h3 className="text-lg md:text-xl font-semibold">Recent Blogs</h3>

          <div className="bg-white border rounded-2xl p-4">
            <img src={blog1} className="rounded-xl mb-4 w-full h-auto" />
            <h4 className="font-semibold text-sm md:text-base">Three key beauty business trends</h4>
            <p className="text-sm text-gray-500 mt-2">
              Duis autem vel eum iriure dolor in hendrerit.
            </p>
            <span className="underline text-sm mt-3 inline-block">
              + Read more
            </span>
          </div>

          <img src={blog2} className="rounded-2xl w-full h-auto" />
        </aside>

        {/* BLOG CONTENT */}
        <main className="lg:col-span-9 order-1 lg:order-2">
          <img
            src={blog.image}
            className="rounded-2xl mb-4 md:mb-6 w-full h-auto"
          />

          <h1 className="text-2xl md:text-3xl font-bold mb-2">{blog.title}</h1>

          <p className="text-sm text-gray-500 mb-4 md:mb-6">
            By {blog.author} · {blog.date} · {blog.comments} comments
          </p>

          <div className="text-gray-700 leading-relaxed space-y-4 whitespace-pre-line text-sm md:text-base">
            {blog.content}
          </div>
        </main>
      </div>

      <Footer />
    </>
  );
}
