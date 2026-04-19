import React from "react";
import Layout from "../../../public/components/layout/Layout";

const AddBLog = () => {
  return (
    <>
      <Layout>
        {" "}
        <div className="mx-14 mt-5 border-2 border-blue-400 rounded-lg">
          <div className="mt-10 text-center font-bold">Samachar Banaune</div>
          <div className="mt-3 text-center text-4xl font-bold">Form Varau</div>
          <div className="p-8">
            <div className="flex gap-4">
              <input
                type="Name"
                name="name"
                className="mt-1 block w-1/2 rounded-md border border-slate-300 bg-white px-3 py-4 placeholder-slate-400 shadow-sm placeholder:font-semibold placeholder:text-gray-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 sm:text-sm"
                placeholder="Title *"
              />
              <input
                type="text"
                name="subtitile"
                className="mt-1 block w-1/2 rounded-md border border-slate-300 bg-white px-3 py-4 placeholder-slate-400 shadow-sm placeholder:font-semibold placeholder:text-gray-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 sm:text-sm"
                placeholder="Sub Title *"
              />
            </div>
            <div className="flex gap-4 mb-2">
              <input
                type="file"
                name="image"
                className="mt-1 block w-1/2 rounded-md border border-slate-300 bg-white px-3 py-4 placeholder-slate-400 shadow-sm placeholder:font-semibold placeholder:text-gray-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 sm:text-sm"
              />
              <input
                type="text"
                name="category"
                className="mt-1 block w-1/2 rounded-md border border-slate-300 bg-white px-3 py-4 placeholder-slate-400 shadow-sm placeholder:font-semibold placeholder:text-gray-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 sm:text-sm"
                placeholder="Category *"
              />
            </div>

            <div className>
              <textarea
                name="textarea"
                id="text"
                cols={30}
                rows={10}
                className="mb-10 h-40 w-full resize-none rounded-md border border-slate-300 p-5 font-semibold text-gray-300"
                defaultValue={"Message"}
              />
            </div>
            <div className="text-center">
              <a className="cursor-pointer rounded-lg bg-blue-700 px-8 py-5 text-sm font-semibold text-white">
                Submit
              </a>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default AddBLog;
