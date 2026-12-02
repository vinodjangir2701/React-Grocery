import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


export default function ProductDetail() {

  const { id } = useParams();

  console.log(id);

  const API = `https://dummyjson.com/products/${id}`

  const [productDetail, setProductDetail] = useState([]);

  useEffect(() => {
    axios.get(API)
      .then(res => setProductDetail(res.data))
      .catch(err => console.log(err));
  }, [])




  return (
    <section className="max-w-[1300px] mx-auto bg-white">

      {/* Main Product Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

          {/* ================= LEFT ================= */}

          <div className="flex gap-4">

            {/* Thumbnail Images */}
            <div className="w-20 shrink-0 flex flex-col gap-4">

              {/* Thumbnail */}
              <button className="w-20 h-20 border border-black rounded-lg p-2 bg-white">
                <img
                  src={productDetail.thumbnail}
                  alt={productDetail.title}
                  className="w-full h-full object-contain"
                />
              </button>

              {/* Product Images */}
              {productDetail.images?.map((image, index) => (
                <button
                  key={index}
                  className="w-20 h-20 border border-gray-200 rounded-lg p-2 bg-white"
                >
                  <img
                    src={image}
                    alt={`${productDetail.title}-${index}`}
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}

            </div>


            {/* Main Product Image */}
            <div className="flex-1 min-h-[450px] flex items-center justify-center bg-gray-50 rounded-xl p-8">

              <img
                src={productDetail.images?.[0] || productDetail.thumbnail}
                alt={productDetail.title}
                className="max-w-full max-h-[500px] object-contain"
              />

            </div>

          </div>


          {/* ================= RIGHT ================= */}

          <div className="flex flex-col">

            {/* Brand / Category */}
            <div className="flex items-center gap-3 mb-3">

              <span className="text-sm text-gray-500 uppercase tracking-wide">
                {productDetail.brand}
              </span>

              <span className="w-1 h-1 rounded-full bg-gray-400"></span>

              <span className="text-sm text-gray-500 capitalize">
                {productDetail.category}
              </span>

            </div>


            {/* Product Title */}
            <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 leading-tight">
              {productDetail.title}
            </h1>


            {/* Rating */}
            <div className="flex items-center gap-3 mt-4">

              <div className="flex items-center gap-1">

                <span className="text-yellow-400 text-lg">★</span>
                <span className="text-yellow-400 text-lg">★</span>
                <span className="text-yellow-400 text-lg">★</span>
                <span className="text-gray-300 text-lg">★</span>
                <span className="text-gray-300 text-lg">★</span>

              </div>

              <span className="text-sm font-medium">
                {productDetail.rating}
              </span>

              <span className="text-sm text-gray-400">
                ({productDetail.reviews?.length || 0} Reviews)
              </span>

            </div>


            {/* Description */}
            <p className="text-gray-600 leading-7 mt-6">
              {productDetail.description}
            </p>


            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-5">

              {productDetail.tags?.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-600"
                >
                  #{tag}
                </span>
              ))}

            </div>


            {/* Price */}
            <div className="flex items-end gap-3 mt-7">

              <span className="text-3xl font-bold text-gray-900">
                $
                {(
                  productDetail.price -
                  (productDetail.price * productDetail.discountPercentage) / 100
                ).toFixed(2)}
              </span>

              <span className="text-lg text-gray-400 line-through mb-1">
                ${productDetail.price}
              </span>

              <span className="text-sm font-medium text-green-600 mb-1">
                {productDetail.discountPercentage}% OFF
              </span>

            </div>


            {/* Stock */}
            <div className="mt-4">

              <span className="text-sm font-medium text-green-600">
                ● {productDetail.availabilityStatus}
              </span>

              <span className="text-sm text-gray-500 ml-3">
                {productDetail.stock} items available
              </span>

            </div>


            {/* Divider */}
            <div className="border-t border-gray-200 my-7"></div>


            {/* Quantity + Cart */}
            <div className="flex flex-col sm:flex-row gap-4">

              {/* Quantity */}
              <div className="flex items-center border border-gray-300 rounded-full w-fit">

                <button className="w-11 h-11 flex items-center justify-center">
                  −
                </button>

                <span className="w-10 text-center font-medium">
                  1
                </span>

                <button className="w-11 h-11 flex items-center justify-center">
                  +
                </button>

              </div>


              {/* Add To Cart */}
              <button
                className="flex-1 bg-black text-white rounded-full px-7 py-3
            flex items-center justify-center gap-2
            hover:bg-gray-800 transition"
              >

                🛒

                Add to Cart

              </button>

            </div>

          </div>

        </div>


        {/* ================= BOTTOM FEATURES ================= */}

        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-gray-200 mt-14 pt-8">


          {/* Shipping */}
          <div className="flex items-start gap-3 px-4 py-3 border-r border-gray-200">

            <div className="text-2xl">
              🚚
            </div>

            <div>

              <h4 className="text-sm font-semibold">
                Shipping
              </h4>

              <p className="text-xs text-gray-500 mt-1">
                {productDetail.shippingInformation}
              </p>

            </div>

          </div>


          {/* Warranty */}
          <div className="flex items-start gap-3 px-4 py-3 md:border-r border-gray-200">

            <div className="text-2xl">
              🛡️
            </div>

            <div>

              <h4 className="text-sm font-semibold">
                Warranty
              </h4>

              <p className="text-xs text-gray-500 mt-1">
                {productDetail.warrantyInformation}
              </p>

            </div>

          </div>


          {/* Returns */}
          <div className="flex items-start gap-3 px-4 py-3 border-r border-gray-200">

            <div className="text-2xl">
              ↩️
            </div>

            <div>

              <h4 className="text-sm font-semibold">
                Returns
              </h4>

              <p className="text-xs text-gray-500 mt-1">
                {productDetail.returnPolicy}
              </p>

            </div>

          </div>


          {/* Availability */}
          <div className="flex items-start gap-3 px-4 py-3">

            <div className="text-2xl">
              📦
            </div>

            <div>

              <h4 className="text-sm font-semibold">
                Availability
              </h4>

              <p className="text-xs text-gray-500 mt-1">
                {productDetail.availabilityStatus}
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}