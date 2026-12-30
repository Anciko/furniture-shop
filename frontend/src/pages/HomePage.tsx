import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import Couch from "@/data/images/couch.png";
import { products } from "@/data/products";
import FeatureProducts from "@/components/shared/FeatureProducts";
import RecentBlogs from "@/components/shared/RecentBlogs";
import { posts } from "@/data/posts";

function HomePage() {
  return (
    <>
      <div className="flex flex-col pb-8 lg:flex-row lg:justify-between lg:pb-12">
        {/* Text Section */}
        <div className="my-8 text-center lg:mb-0 lg:mt-16 lg:w-2/5 lg:text-left">
          <h1 className="mb-4 text-4xl font-extrabold text-own lg:mb-8 lg:text-6xl">
            Modern Interior Design Studio
          </h1>
          <p className="mb-6 text-own lg:mb-8">
            Furniture is an essential component of any living space, providing
            functionality, comfort, and aesthetic appeal.
          </p>
          <div>
            <Button
              render={<Link to="#" />}
              className="mr-2 rounded-full bg-orange-300 hover:bg-cutom px-8 py-6 text-base font-bold"
            >
              Shop Now
            </Button>
            <Button
              render={<Link to="#" />}
              variant="outline"
              className="rounded-full px-8 py-6 text-base font-bold text-own"
            >
              Explore
            </Button>
          </div>
        </div>
        {/* Image Section */}
        <img src={Couch} alt="Couch" className="w-full lg:w-3/5" />
      </div>
      <FeatureProducts products={products} />
      <RecentBlogs posts={posts} />
    </>
  );
}

export default HomePage;
