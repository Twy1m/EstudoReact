// import { use } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ChevronLeftIcon, TrashIcon } from "lucide-react";


function TaskPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title");
  const description = searchParams.get("description");

  return (
    <div className="flex h-screen w-screen bg-slate-500 p-6 align-middle text-center justify-center" >


      <div className= " w-[500px] space-y-4">
        <div className="flex justify-center relative">
        <button onClick={()=> (navigate(-1))} className="absolute left-0 top-0 bottom-0 text-slate-100">
          <ChevronLeftIcon />
        </button>
        <h1 className="text-3xl text-slate-100 font-bold text-center">
          Detalhes da Tarefa
        </h1>
        </div>

      <div className="bg-slate-600 p-4 rounded-md">
        <h2 className="text-xl text-white font-bold"> {title}</h2>
        <p className="text-white"> {description}</p>
      </div>
      </div>
    </div>
  );
}

export default TaskPage;
