import StudentControl from "./StudentControl";
import StudentList from "./StudentList";
import StudentForm from "./StudentForm";

export default function Bai10() {
  return (
    <div>
      <div>
        <div>
          <StudentControl></StudentControl>
          <StudentList></StudentList>
        </div>
      </div>

      <div>
        <StudentForm></StudentForm>
      </div>
    </div>
  );
}
