import CommonForm from "@/app/components/commonForm";

export default function Home() {
  const formConfiguration = [
    {
      type: "text",
      name: "firstname",
      label: "First Name",
      placeholder: "John",
    },
    {
      type: "text",
      name: "lastname",
      label: "Last Name",
      placeholder: "Doe",
    },
    {
      type: "text",
      name: "enrollment_number",
      label: "Enrollment Number",
      placeholder: "22CEUOS100",
    },
    {
      type: "text",
      name: "college_name",
      label: "College Name",
      placeholder: "XYZ University",
    },
    {
      type: "text",
      name: "father_name",
      label: "Father's Name",
      placeholder: "Robert Doe",
    },
    {
      type: "text",
      name: "aadhar_number",
      label: "Aadhar Number",
      placeholder: "875612345678",
    },
    {
      type: "select",
      name: "gender",
      label: "Gender",
      options: ["Male", "Female", "Other"],
    },
    {
      type: "button",
      label: "Save Data",
    },
  ];

  return (
    <main className="min-h-screen p-10 bg-gray-100 flex justify-center items-center">
      <div className="w-full max-w-md text-black">
        <h1 className="text-2xl text-black font-bold mb-5 text-center">
          Common Form Demo
        </h1>

        <CommonForm formFields={formConfiguration} />
      </div>
    </main>
  );
}
