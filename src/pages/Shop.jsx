import { useEffect, useState } from "react";
import Card from "../components/Card";
import axios from "axios";
import { Link, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { X } from "lucide-react";

export default function Shop() {

  const [searchParams] = useSearchParams()
  const search = searchParams.get("search");
  const [productsCard, setProductsCard] = useState([]);
  const [categories, setCategories] = useState([]);
  const navigateShop = useNavigate();
  const { slug } = useParams();

  const location = useLocation();


  const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState();
  const limit = 30;
  const totalPages = Math.ceil(totalProducts / limit);
  const skip = (currentPage - 1) * limit;


  useEffect(() => {
    const getProducts = async () => {


      let API = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;

      if (slug != null) {
        API = `https://dummyjson.com/products/category/${slug}`;
      }

      if (search && search.trim() !== "") {
        API = `https://dummyjson.com/products/search?q=${encodeURIComponent(search)}`;
      }

      try {
        const res = await axios.get(API);
        setProductsCard(res.data.products);
        setTotalProducts(res.data.total);
      } catch (err) {
        console.log(err);
      }

    };
    getProducts();
  }, [search, slug, currentPage]);

  function allProduct() {
    navigateShop("/shop");
    // window.location.reload();
  }

  useEffect(() => {
    const getCategories = async () => {
      let CAT_API = "https://dummyjson.com/products/categories";
      try {
        const res = await axios.get(CAT_API);
        setCategories(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    getCategories();
  }, []);


  return (
    <div>
      <div className="bg-[#003b5c] py-20">
        <h1 className="text-center text-4xl font-bold text-[#ffffff]">Shop</h1>
      </div>


      <div className="max-w-[1300px] mx-auto my-20 px-4">

        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10">
          {/* ================= LEFT FILTER ================= */}
          <aside className="border border-slate-200 rounded-xl p-5 h-fit">

            <h2 className="text-xl font-bold text-slate-800 mb-6">
              Filters
            </h2>

            {/* Search */}
            {search && (
              <div className="mb-7">

                <p className="text-sm font-semibold mb-2">
                  Search
                </p>

                <div className="inline-flex items-center gap-2 rounded-full bg-[#003b5c] px-4 py-2 text-sm font-bold text-white capitalize">
                  {search}

                  <X
                    size={16}
                    className="cursor-pointer"
                    onClick={allProduct}
                  />
                </div>

              </div>
            )}

            {/* Categories */}
            <div className="mb-7">

              <h3 className="font-semibold text-slate-800 mb-4">
                Categories
              </h3>

              <div className="flex flex-col gap-3">

                <Link to="/shop" className="text-left text-md text-slate-600 hover:text-[#003b5c]">
                  All Products
                </Link>

                {
                  categories.map((category) => (
                    <Link to={`/shop/${category.slug}`}
                      key={category}
                      className={`${location.pathname === `/shop/${category.slug}` && "text-sky-900 font-bold"} text-md text-grey capitalize`}
                    >
                      {category.name}
                    </Link>
                  ))
                }



              </div>

            </div>
          </aside>


          {/* ================= RIGHT PRODUCTS ================= */}
          
          <section>


             

            {/* Top bar */}
            <div className="flex items-center justify-between mb-8">

              <p className="text-sm text-slate-500">
                {
                  location.pathname === "/shop" ? `Showing All ${totalProducts} Products` : `Showing ${productsCard.length} of ${totalProducts} Products`
                }

              </p>

            </div>


            {/* Products */}
            <div className="flex flex-wrap gap-5 justify-between">

              {productsCard.map((product) => (

                <Card
                  key={product.id}
                  productsCard={product}
                />

              ))}

            </div>


            {/* Pagination */}
            <div className="flex justify-center items-center gap-2 mt-12">

              {/* Previous */}
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
                className="px-4 py-2 border rounded-lg disabled:opacity-40"
              >
                Previous
              </button>


              {/* Page Numbers */}
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (

                <button
                  key={page}
                  onClick={() => (
                    setCurrentPage(page),
                    window.scrollTo({
                      top: 250,
                      behavior: "smooth",
                    })
                  )}
              className={`px-4 py-2 rounded-lg ${currentPage === page
                ? "bg-[#003b5c] text-white"
                : "border"
                }`}
                >
              {page}
            </button>

              ))}


            {/* Next */}
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
              className="px-4 py-2 border rounded-lg disabled:opacity-40"
            >
              Next
            </button>

        </div>

      </section>

    </div>

      </div >

    </div >
  )
}
