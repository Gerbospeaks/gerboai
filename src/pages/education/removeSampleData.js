// One-time cleanup: deletes the sample records that older versions of the app
// wrote into each new school account. A record is deleted only if it still
// matches the original sample, so anything a user has edited is kept.
import { collection, deleteDoc, doc, getDoc, getDocs } from "firebase/firestore";
import { db } from "../../firebase";

const SAMPLES = {
  students: [{ id: "mock1", name: "Amara Dlamini", parent: "Nomvula Dlamini", phone: "071 234 5678" }],
  staff: [{ id: "smock1", name: "Mrs. Sarah Johnson", email: "sarah@school.com", phone: "082 111 2222" }],
  events: [{ id: "emock1", title: "Sports Day", date: "2026-03-15" }],
  homework: [
    { id: "hw1", title: "Addition worksheet pg 14", dueDate: "2026-03-07" },
    { id: "hw2", title: "Read pages 10-12 of reader", dueDate: "2026-03-07" },
    { id: "hw3", title: "Draw the life cycle of a frog", dueDate: "2026-03-10" },
  ],
  notices: [
    { id: "n1", title: "School closed on Friday 21 March", date: "2026-03-06" },
    { id: "n2", title: "Sports Day permission slip", date: "2026-03-05" },
    { id: "n3", title: "Reminder: Fee payment due", date: "2026-03-04" },
  ],
};

const SAMPLE_TIMETABLE = {
  "Grade R": {
    Monday: [
      "Circle Time",
      "Phonics",
      "Snack",
      "Art & Craft",
      "Free Play",
      "Story Time",
    ],
    Tuesday: [
      "Circle Time",
      "Numbers",
      "Snack",
      "Music",
      "Free Play",
      "Story Time",
    ],
    Wednesday: [
      "Circle Time",
      "Phonics",
      "Snack",
      "PE/Movement",
      "Free Play",
      "Story Time",
    ],
    Thursday: [
      "Circle Time",
      "Numbers",
      "Snack",
      "Art & Craft",
      "Free Play",
      "Story Time",
    ],
    Friday: [
      "Circle Time",
      "Show & Tell",
      "Snack",
      "Music",
      "Free Play",
      "Goodbye Circle",
    ],
  },
  "Grade 1": {
    Monday: [
      "English",
      "Maths",
      "Break",
      "Life Skills",
      "Afrikaans",
      "Reading",
    ],
    Tuesday: ["Maths", "English", "Break", "Natural Science", "Art", "Phonics"],
    Wednesday: ["English", "Maths", "Break", "PE", "Afrikaans", "Library"],
    Thursday: [
      "Maths",
      "Life Skills",
      "Break",
      "English",
      "Natural Science",
      "Reading",
    ],
    Friday: ["English", "Maths", "Break", "Music", "Show & Tell", "Pack Up"],
  },
  "Grade 2": {
    Monday: [
      "English",
      "Maths",
      "Break",
      "Life Skills",
      "Afrikaans",
      "Reading",
    ],
    Tuesday: [
      "Maths",
      "English",
      "Break",
      "Natural Science",
      "Art",
      "Social Studies",
    ],
    Wednesday: ["English", "Maths", "Break", "PE", "Afrikaans", "Library"],
    Thursday: [
      "Maths",
      "Social Studies",
      "Break",
      "English",
      "Natural Science",
      "Reading",
    ],
    Friday: [
      "English",
      "Maths",
      "Break",
      "Music",
      "Creative Writing",
      "Pack Up",
    ],
  },
  "Grade 3": {
    Monday: [
      "English",
      "Maths",
      "Break",
      "Life Skills",
      "Afrikaans",
      "Reading",
    ],
    Tuesday: [
      "Maths",
      "English",
      "Break",
      "Natural Science",
      "Technology",
      "Social Studies",
    ],
    Wednesday: ["English", "Maths", "Break", "PE", "Afrikaans", "Library"],
    Thursday: [
      "Maths",
      "Social Studies",
      "Break",
      "English",
      "Natural Science",
      "Reading",
    ],
    Friday: [
      "English",
      "Maths",
      "Break",
      "Music",
      "Creative Project",
      "Pack Up",
    ],
  },
};

const matches = (data, sample) =>
  Object.entries(sample).every(([key, value]) => data[key] === value);

export async function removeSampleData(uid) {
  for (const [name, samples] of Object.entries(SAMPLES)) {
    const snap = await getDocs(collection(db, "users", uid, name));
    await Promise.all(
      snap.docs
        .filter((d) => samples.some((s) => matches(d.data(), s)))
        .map((d) => deleteDoc(d.ref)),
    );
  }

  for (const [className, schedule] of Object.entries(SAMPLE_TIMETABLE)) {
    const ref = doc(db, "users", uid, "timetable", className.replace(/\s+/g, "-"));
    const snap = await getDoc(ref);
    const unchanged =
      snap.exists() &&
      Object.entries(schedule).every(
        ([day, lessons]) => snap.data()[day]?.join("|") === lessons.join("|"),
      );
    if (unchanged) await deleteDoc(ref);
  }
}
