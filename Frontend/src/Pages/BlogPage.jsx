import React from "react";
import { Link } from "react-router-dom";
import Navbaar2 from "../Components/Navbaar2";
import Footer from "../Components/Footer";

// sidebar images
import blog1 from "../assets/Blog1.jpg";
import blog2 from "../assets/Blog2.jpg";

// blog images
import blog3 from "../assets/blog3.jpg";
import blog5 from "../assets/blog5.jpg";
import blog6 from "../assets/blog6.jpg";
import blog7 from "../assets/blog7.jpg";
import blog8 from "../assets/blog8.jpg";
import blog9 from "../assets/blog9.jpg";
import blog10 from "../assets/blog10.jpg";

/* ================= BLOG DATA ================= */
const blogs = [
  {
    id: 1,
    slug: "stet-clita-kasd-gubergren",
    title: "Stet clita kasd gubergren",
    image: blog3,
    date: "19",
    month: "02",
  },
  {
    id: 2,
    slug: "sed-diam-nonum-nibh-euismod",
    title: "Sed diam nonum nibh euismod",
    image: blog5,
    date: "19",
    month: "02",
  },
  {
    id: 3,
    slug: "vero-eros-et-accumsan-et-justo",
    title: "Vero eros et accumsan et justo",
    image: blog6,
    date: "19",
    month: "02",
  },
  {
    id: 4,
    slug: "stet-clita-kasd-guber-sea-takimata",
    title: "Stet clita kasd guber sea takimata",
    image: blog7,
    date: "19",
    month: "02",
  },
  {
    id: 5,
    slug: "at-vero-eos-et-accusam-et-justo",
    title: "At vero eos et accusam et justo",
    image: blog8,
    date: "19",
    month: "02",
  },
  {
    id: 6,
    slug: "torem-ipsum-dolor-sit-amet",
    title: "Torem ipsum dolor sit amet",
    image: blog9,
    date: "19",
    month: "02",
  },
  {
    id: 7,
    slug: "duis-autem-vel-eum-tempor",
    title: "Duis autem vel eum tempor",
    image: blog10,
    date: "19",
    month: "02",
  },
];

export default function BlogPage() {
  return (
    <>
      <Navbaar2 />

      <div className="bg-white">
        <div className="max-w-8xl mx-auto px-4 md:px-6 py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10">
          
          {/* ================= LEFT SIDEBAR ================= */}
          <aside className="lg:col-span-3 space-y-6 md:space-y-8 order-2 lg:order-1">
            {/* Recent Blogs */}
            <div>
              <h3 className="text-lg md:text-xl font-semibold mb-4">Recent Blogs</h3>

              <div className="bg-white border border-gray-200 rounded-2xl p-4">
                <img
                  src={blog1}
                  alt="Recent Blog"
                  className="rounded-xl mb-4 w-full h-auto"
                />

                <h4 className="font-semibold mb-2 text-sm md:text-base">
                  Lorem ipsum dolor sit amet
                </h4>

                <p className="text-sm text-gray-500 leading-relaxed">
                  Duis autem vel eum iriure dolor in hendrerit in vulputate velit
                  esse molestie consequat, vel il..
                </p>

                <Link
                  to="/blog/stet-clita-kasd-gubergren"
                  className="mt-3 inline-block text-sm font-medium underline"
                >
                  + Read more
                </Link>
              </div>

              {/* Dots */}
              <div className="flex gap-2 justify-center mt-4">
                <span className="w-2 h-2 bg-gray-300 rounded-full" />
                <span className="w-2 h-2 bg-gray-300 rounded-full" />
                <span className="w-2 h-2 bg-indigo-500 rounded-full" />
              </div>
            </div>

            {/* Promo Banner */}
            <div>
              <img
                src={blog2}
                alt="Promo Banner"
                className="rounded-2xl w-full h-auto"
              />
            </div>
          </aside>

          {/* ================= MAIN BLOG LIST ================= */}
          <main className="lg:col-span-9 order-1 lg:order-2">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8">Blog</h2>

            <div className="space-y-6 md:space-y-8">
              {blogs.map((blog) => (
                <div
                  key={blog.id}
                  className="flex flex-col md:flex-row gap-4 md:gap-6 p-4 md:p-6 border border-gray-200 rounded-2xl"
                >
                  
                  {/* Image */}
                  <div className="relative w-full md:w-[280px] lg:w-[320px] shrink-0">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="rounded-xl w-full h-48 md:h-40 lg:h-48 object-cover"
                    />

                    {/* Date Badge */}
                    <div className="absolute top-3 md:top-4 left-3 md:left-4 bg-white rounded-lg px-2 md:px-3 py-1 md:py-2 text-center shadow">
                      <p className="text-sm md:text-lg font-bold">{blog.date}</p>
                      <p className="text-xs text-gray-500">{blog.month}</p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl font-semibold mb-2">
                      {blog.title}
                    </h3>

                    <p className="text-sm text-gray-500 mb-3">
                      By John Doe · 0 comments
                    </p>

                    <p className="text-gray-600 leading-relaxed mb-4 text-sm md:text-base">
                      Duis autem vel eum iriure dolor in hendrerit in vulputate
                      velit esse molestie consequat, vel illum d..
                    </p>

                    <Link
                      to={`/blog/${blog.slug}`}
                      className="text-sm font-medium underline"
                    >
                      + Continue Reading
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>

      <Footer />
    </>
  );
}
