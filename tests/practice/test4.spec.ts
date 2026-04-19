import { expect, test } from "@playwright/test";
import { PersonalNotes } from "../../src/pages/practice/personal-notes-page";

test("Add personal notes", async ({ page }) => {
  let personalNotesPage = new PersonalNotes(page);

  const notes = [
    {
      title: "Nhà khoa học Việt biến bùn thải giấy thành vật liệu có ích",
      content:
        "Nghieen cứu đã biến bùn thải từ nhà máy giấy thành vật liệu có ích, giúp giảm ô nhiễm môi trường và tạo ra sản phẩm mới có giá trị kinh tế.",
    },
    {
      title: "Đưa công nghệ trí tuệ nhân tạo vào dự báo sớm rủi ro thiên tai",
      content: "",
    },
    {
      title: "Tạo thành công hạt giống hành tím",
      content: "Viện Khoa học kỹ thuật nông n",
    },
    {
      title:
        "47 công trình thắng giải Sáng tạo khoa học công nghệ Việt Nam 2023",
      content: "conten",
    },
    {
      title: "TP HCM đặt hàng nghiên cứu khung bệnh án điện tử dùng chung",
      content: "Ngài",
    },
    { title: "title 6", content: "content 6" },
    { title: "title 7", content: "content 7" },
    { title: "title 8", content: "content 8" },
    { title: "title 9", content: "content 9" },
    { title: "title 10", content: "content 10" },
  ];

  await test.step("Đi đến trang Personal Notes Page", async () => {
    await personalNotesPage.goToPersonalNotesPage();
  });

  await test.step("Thêm mới 10 note có nội dung là tiêu đề và một phần ngắn", async () => {
    for (const note of notes) {
      await personalNotesPage.fillTitle(note.title);
      await personalNotesPage.fillContent(note.content);
      await personalNotesPage.clickAddNote();
    }
  });

  await test.step("Thực hiện search theo tiêu đề bài báo bất kì.", async () => {
    await personalNotesPage.searchNote("Việt");
  });

  await test.step("Kiểm tra tất cả các bài báo search được đều chứa keyword đã tìm kiếm", async () => {
    const listTitles = await personalNotesPage.getAllTitleInList();
    for (let i = 0; i < listTitles.length; i++) {
      expect(listTitles[i]).toContain("Việt");
    }
  });
});
