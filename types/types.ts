import { useState, useEffect } from "react";

export interface CategoryProps {
   id:string,
   name:string,
   slug:string,
   description:string
}


export interface CarMakeProps{
   id:string,
   name:string,
   slug:string
}

export default function AdminCarModelsPage() {

  const [makes, setMakes] = useState<any[]>([]);

  useEffect(() => {
    // Fetch data here
  }, []);

  return (
    <div>
      {/* Page content */}
    </div>
  );
}