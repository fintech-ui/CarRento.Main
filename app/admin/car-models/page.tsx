
// 'use client'


// import { getAllCarMake } from "@/api/carService";
// import { useState, useEffect } from "react";
// import AdminPageHeader from "@/components/admin/pageheader";
// import Modal from "@/components/modal";
// import { toast } from "react-toastify";

// import {
//   DataTable,
//   DataTableAction,
//   DataTableColumn,
// } from "@/components/data-table/data-table";



// const [makes, setMakes] = useState<any[]>([]);
// const [isMakesLoading, setIsMakesLoading] = useState(false);

// useEffect(() => {
//   const fetchMakes = async () => {
//     try {
//       setIsMakesLoading(true);

//       const res = await getAllCarMake();

//       console.log("Car Makes Response:", res);

//       if (res.status) {
//         setMakes(res.data);
//       }
//     } catch (error) {
//       console.error("Error fetching car makes:", error);
//       toast.error("Failed to load car makes");
//     } finally {
//       setIsMakesLoading(false);
//     }
//   };

//   fetchMakes();
// }, []);



// export default function AdminCarModelsPage() {

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [models, setModels] = useState<any[]>([]);
//   const [makes, setMakes] = useState<any[]>([]);
//   const [refresh, setRefresh] = useState(false);

//   const [input, setInput] = useState({
//     name: "",
//     slug: "",
//     makeId: "",
//   });

//   const columns: DataTableColumn<any>[] = [
//     { key: "id", label: "Model ID" },
//     { key: "name", label: "Vehicle Model Name" },
//     { key: "make", label: "Vehicle Make Name" },
//     { key: "slug", label: "Slug" },
//   ];

//   const actions: DataTableAction<any>[] = [
//     {
//       label: "View",
//       onClick: (model) => console.log("View", model),
//     },
//     {
//       label: "Edit",
//       onClick: (model) => console.log("Edit", model),
//     },
//     {
//       label: "Delete",
//       variant: "destructive",
//       onClick: (model) => console.log("Delete", model),
//     },
//   ];

//   return (
//     <div>
//       <AdminPageHeader
//         title="Managers Car Models"
//         subtitle="Add, remove, edit or update car models data"
//         action={() => setIsModalOpen(true)}
//         actionText="Create model"
//       />

//       <DataTable
//         data={models}
//         columns={columns}
//         actions={actions}
//         searchKey="name"
//         searchable
//         selectable
//         pagination
//         pageSize={3}
//       />

//       <Modal
//         title="Create Car Model"
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//       >
//         <form>
//           <div className="flex flex-col gap-5">

//             <div>
//               <label>Model Name</label>
//               <input
//                 type="text"
//                 value={input.name}
//                 onChange={(e) =>
//                   setInput({ ...input, name: e.target.value })
//                 }
//                 className="w-full rounded-lg px-5 py-2.5 text-sm bg-transparent border"
//               />
//             </div>

//             <div>
//               <label>Slug</label>
//               <input
//                 type="text"
//                 value={input.slug}
//                 onChange={(e) =>
//                   setInput({ ...input, slug: e.target.value })
//                 }
//                 className="w-full rounded-lg px-5 py-2.5 text-sm bg-transparent border"
//               />
//             </div>



//             <div>
//               <label>Car Make</label>
//               <select
//                 value={input.makeId}
//                 onChange={(e) =>
//                   setInput({ ...input, makeId: e.target.value })
//                 }
//                 className="w-full rounded-lg px-5 py-2.5 text-sm bg-transparent border"
//               >
//                 <option value="">Select Car Make</option>

//                 {makes.map((make) => (
//                   <option key={make.id} value={make.id}>
//                     {make.name}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <button
//               type="submit"
//               disabled={isLoading}
//               className="px-5 py-3 rounded-xl bg-green-600 text-white"
//             >
//               {isLoading ? "Please wait..." : "Save and Continue"}
//             </button>

//           </div>
//         </form>
//       </Modal>
//     </div>
//   );
// }





// 'use client';

// import {
//   getAllCarMake,
//   createModel,
//   getAllCarModel
// } from "@/api/carService";







// // import { getAllCarMake } from "@/api/carService";


// import { useState, useEffect } from "react";
// import AdminPageHeader from "@/components/admin/pageheader";
// import Modal from "@/components/modal";
// import { toast } from "react-toastify";

// import {
//   DataTable,
//   DataTableAction,
//   DataTableColumn,
// } from "@/components/data-table/data-table";

// export default function AdminCarModelsPage() {

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [models, setModels] = useState<any[]>([]);
//   const [makes, setMakes] = useState<any[]>([]);
//   const [isMakesLoading, setIsMakesLoading] = useState(false);
//   const [refresh, setRefresh] = useState(false);

//   const [input, setInput] = useState({
//     name: "",
//     slug: "",
//     makeId: "",
//   });

//   // Fetch car makes from API
//   useEffect(() => {
//     const fetchMakes = async () => {
//       try {
//         setIsMakesLoading(true);

//         const res = await getAllCarMake();

//         console.log("Car Makes Response:", res);

//         if (res.status && Array.isArray(res.data)) {
//           setMakes(res.data);
//         } else {
//           setMakes([]);
//           toast.error("No car makes found");
//         }

//       } catch (error) {
//         console.error("Error fetching car makes:", error);
//         toast.error("Failed to load car makes");
//       } finally {
//         setIsMakesLoading(false);
//       }
//     };

//     fetchMakes();
//   }, [refresh]);

//   const columns: DataTableColumn<any>[] = [
//     { key: "id", label: "Model ID" },
//     { key: "name", label: "Vehicle Model Name" },
//     { key: "make", label: "Vehicle Make Name" },
//     { key: "slug", label: "Slug" },
//   ];

//   const actions: DataTableAction<any>[] = [
//     {
//       label: "View",
//       onClick: (model) => console.log("View", model),
//     },
//     {
//       label: "Edit",
//       onClick: (model) => console.log("Edit", model),
//     },
//     {
//       label: "Delete",
//       variant: "destructive",
//       onClick: (model) => console.log("Delete", model),
//     },
//   ];

//   return (
//     <div>
//       <AdminPageHeader
//         title="Managers Car Models"
//         subtitle="Add, remove, edit or update car models data"
//         action={() => setIsModalOpen(true)}
//         actionText="Create model"
//       />

//       <DataTable
//         data={models}
//         columns={columns}
//         actions={actions}
//         searchKey="name"
//         searchable
//         selectable
//         pagination
//         pageSize={3}
//       />

//       <Modal
//         title="Create Car Model"
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//       >
//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//             console.log("Car Model Input:", input);
//           }}
//         >
//           <div className="flex flex-col gap-5">

//             <div>
//               <label>Model Name</label>
//               <input
//                 type="text"
//                 value={input.name}
//                 onChange={(e) =>
//                   setInput({ ...input, name: e.target.value })
//                 }
//                 className="w-full rounded-lg px-5 py-2.5 text-sm bg-transparent border"
//                 required
//               />
//             </div>

//             <div>
//               <label>Slug</label>
//               <input
//                 type="text"
//                 value={input.slug}
//                 onChange={(e) =>
//                   setInput({ ...input, slug: e.target.value })
//                 }
//                 className="w-full rounded-lg px-5 py-2.5 text-sm bg-transparent border"
//                 required
//               />
//             </div>

//             <div>
//               <label>Car Make</label>

//               <select
//                 value={input.makeId}
//                 onChange={(e) =>
//                   setInput({ ...input, makeId: e.target.value })
//                 }
//                 className="w-full rounded-lg px-5 py-2.5 text-sm bg-transparent border"
//                 required
//               >
//                 <option value="">
//                   {isMakesLoading
//                     ? "Loading car makes..."
//                     : "Select Car Make"}
//                 </option>

//                 {makes.map((make) => (
//                   <option key={make.id} value={make.id}>
//                     {make.name}
//                   </option>
//                 ))}
//               </select>

//               {!isMakesLoading && makes.length === 0 && (
//                 <p className="text-red-500 text-sm mt-2">
//                   No car makes available.
//                 </p>
//               )}
//             </div>


//             <button
//   type="submit"
//   disabled={isLoading || isMakesLoading}
//   className="w-full px-5 py-3 rounded-xl bg-green-600 text-white cursor-pointer hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
//   onClick={() => console.log("Save button clicked")}
// >
//   {isLoading ? "Please wait..." : "Save and Continue"}
// </button>


//             {/* <button
//               type="submit"
//               disabled={isLoading || isMakesLoading}
//               className="px-5 py-3 rounded-xl bg-green-600 text-white"
//             >
//               {isLoading ? "Please wait..." : "Save and Continue"}
//             </button> */}

//           </div>
//         </form>
//       </Modal>
//     </div>
//   );
// }






'use client';

import {
  getAllCarMake,
  createModel,
  getAllCarModel
} from "@/api/carService";

import { useState, useEffect, type FormEvent } from "react";
import AdminPageHeader from "@/components/admin/pageheader";
import Modal from "@/components/modal";
import { toast } from "react-toastify";

import {
  DataTable,
  DataTableAction,
  DataTableColumn,
} from "@/components/data-table/data-table";

export default function AdminCarModelsPage() {

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [models, setModels] = useState<any[]>([]);
  const [makes, setMakes] = useState<any[]>([]);
  const [isMakesLoading, setIsMakesLoading] = useState(false);
  const [refresh, setRefresh] = useState(false);

  const [input, setInput] = useState({
    name: "",
    slug: "",
    makeId: "",
  });

  // Fetch car makes
  useEffect(() => {
    const fetchMakes = async () => {
      try {
        setIsMakesLoading(true);

        const res = await getAllCarMake();

        console.log("Car Makes:", res);

        if (res.status && Array.isArray(res.data)) {
          setMakes(res.data);
        } else {
          setMakes([]);
        }

      } catch (error) {
        console.error(error);
        toast.error("Failed to load car makes");
      } finally {
        setIsMakesLoading(false);
      }
    };

    fetchMakes();
  }, []);

  // Fetch car models
  useEffect(() => {
    const fetchModels = async () => {
      try {
        setIsLoading(true);

        const res = await getAllCarModel();

        console.log("Car Models:", res);

        if (res.status && Array.isArray(res.data)) {
          setModels(res.data);
        } else {
          setModels([]);
        }

      } catch (error) {
        console.error("Error fetching models:", error);
        toast.error("Failed to load car models");
      } finally {
        setIsLoading(false);
      }
    };

    fetchModels();
  }, [refresh]);

  // Create car model
  const handleCreateModel = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setIsLoading(true);

      const payload = {
        name: input.name,
        slug: input.slug,
        makeId: input.makeId,
      };

      console.log("Sending Model Data:", payload);

      const res = await createModel(payload);

      console.log("Create Model Response:", res);

      if (res.status) {

        toast.success("Car model created successfully!");

        setInput({
          name: "",
          slug: "",
          makeId: "",
        });

        setIsModalOpen(false);

        setRefresh(prev => !prev);

      } else {
        toast.error(res.message || "Failed to create car model");
      }






    } catch (error: any) {

      console.error("Create Model Error:", error);

      toast.error(
        error.response?.data?.message || "Something went wrong"
      );

    } finally {
      setIsLoading(false);
    }
  };





//   } catch (error: any) {

//   console.log("FULL ERROR:", error);

//   console.log("ERROR RESPONSE:", error.response?.data);

//   console.log("ERROR STATUS:", error.response?.status);

//   console.log("ERROR MESSAGE:", error.message);

//   toast.error(
//     error.response?.data?.message ||
//     error.message ||
//     "Something went wrong"
//   );

// }



  // Table columns
  const columns: DataTableColumn<any>[] = [
    { key: "id", label: "Model ID" },
    { key: "name", label: "Vehicle Model Name" },
    { key: "make", label: "Vehicle Make Name" },
    { key: "slug", label: "Slug" },
  ];

  // Table actions
  const actions: DataTableAction<any>[] = [
    {
      label: "View",
      onClick: (model) => console.log("View", model),
    },
    {
      label: "Edit",
      onClick: (model) => console.log("Edit", model),
    },
    {
      label: "Delete",
      variant: "destructive",
      onClick: (model) => console.log("Delete", model),
    },
  ];

  return (
    <div>

      <AdminPageHeader
        title="Managers Car Models"
        subtitle="Add, remove, edit or update car models data"
        action={() => setIsModalOpen(true)}
        actionText="Create model"
      />

      <DataTable
        data={models}
        columns={columns}
        actions={actions}
        searchKey="name"
        searchable
        selectable
        pagination
        pageSize={3}
      />

      <Modal
        title="Create Car Model"
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      >

        <form onSubmit={handleCreateModel}>

          <div className="flex flex-col gap-5">

            <div>
              <label>Model Name</label>

              <input
                type="text"
                value={input.name}
                onChange={(e) =>
                  setInput({ ...input, name: e.target.value })
                }
                className="w-full rounded-lg px-5 py-2.5 text-sm bg-transparent border"
                placeholder="Enter model name"
                required
              />
            </div>

            <div>
              <label>Slug</label>

              <input
                type="text"
                value={input.slug}
                onChange={(e) =>
                  setInput({ ...input, slug: e.target.value })
                }
                className="w-full rounded-lg px-5 py-2.5 text-sm bg-transparent border"
                placeholder="Enter model slug"
                required
              />
            </div>

            <div>
              <label>Car Make</label>

              <select
                value={input.makeId}
                onChange={(e) =>
                  setInput({ ...input, makeId: e.target.value })
                }
                className="w-full rounded-lg px-5 py-2.5 text-sm bg-transparent border"
                required
              >

                <option value="">
                  {isMakesLoading
                    ? "Loading car makes..."
                    : "Select Car Make"}
                </option>

                {makes.map((make) => (
                  <option key={make.id} value={make.id}>
                    {make.name}
                  </option>
                ))}

              </select>

              {!isMakesLoading && makes.length === 0 && (
                <p className="text-red-500 text-sm mt-2">
                  No car makes available.
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading || isMakesLoading}
              className="w-full px-5 py-3 rounded-xl bg-green-600 text-white cursor-pointer hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Saving..." : "Save and Continue"}
            </button>

          </div>

        </form>

      </Modal>

    </div>
  );
}