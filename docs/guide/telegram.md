# Thông báo qua Telegram

TaskFlow gửi thông báo của dự án vào một nhóm Telegram: được giao việc, task hoàn thành, task quá hạn, sprint bắt đầu và kết thúc. Nếu nhóm bật **Topics**, mỗi thành viên có thể nhận thông báo của mình trong topic riêng.

Bạn **không cần tạo bot**: cả hệ thống dùng chung bot <BotName />. Chỉ cần thêm bot vào nhóm và kết nối.

## Kết nối nhóm với dự án

*Dành cho Project Manager.*

1. Tạo một nhóm Telegram cho dự án, hoặc dùng nhóm có sẵn.
2. Muốn mỗi người có topic riêng? Vào cài đặt nhóm và bật **Topics** (cần quyền admin nhóm). Làm việc này **trước** khi kết nối — xem lưu ý bên dưới.
3. Thêm bot vào nhóm: **Thêm thành viên** → tìm <BotName />.
4. Trong TaskFlow, mở form **Tạo dự án mới** hoặc **Sửa dự án**, ở mục Telegram bấm **Kết nối tự động**.
5. Bấm sao chép lệnh dạng `/link@tên_bot ABCD2345` và gửi vào nhóm trong vòng 10 phút. Bot trả lời “✅ đã kết nối”, ô Chat ID tự điền. Bấm **Lưu**.

::: warning Bật Topics sau khi đã kết nối?
Bật Topics sẽ nâng nhóm thường lên *supergroup*, và Telegram cấp cho nhóm một Chat ID mới. Khi đó hãy bấm **Kết nối tự động** lại.
:::

::: details Vì sao phải gửi lệnh vào nhóm?
Telegram chỉ cho bot biết Chat ID của một nhóm qua những tin nhắn bot nhận được. Mã một lần trong lệnh `/link` giúp TaskFlow nhận ra đúng nhóm của bạn — không ai khác xem hay nhận được nhóm mà họ không ở trong đó. Ở chế độ privacy mặc định, bot chỉ nhận những lệnh gửi đích danh cho nó (như `/link@tên_bot`), không đọc tin nhắn khác trong nhóm.
:::

## Topic riêng cho từng người

*Dành cho thành viên, không bắt buộc.*

1. Trong nhóm đã bật Topics, tạo một topic cho mình (hoặc nhờ admin nhóm tạo).
2. Trong TaskFlow, mở bảng **Kanban** của dự án → **Thành viên**. Ở dòng của bạn, cạnh ô Topic ID, bấm **Lấy tự động**.
3. Gửi lệnh vừa hiện ra **bên trong topic đó**. Từ giờ thông báo của bạn vào đúng topic này.

## Không nhận được thông báo?

- Bot còn trong nhóm không, và nhóm có cho thành viên gửi tin không?
- Vừa bật Topics? Chat ID đã đổi — kết nối lại nhóm.
- Mã hết hạn sau 10 phút; bấm lại để có mã mới.
- Gửi lệnh nhầm chỗ (chat riêng với bot, hoặc ngoài topic)? Bot sẽ nhắc; gửi lại **chính mã đó** ở đúng chỗ.
- Telegram cho mỗi bot gửi khoảng 20 tin một phút vào một nhóm, nên khi có rất nhiều thay đổi cùng lúc, tin có thể đến chậm.

## Dành cho quản trị hệ thống

Phần này chỉ làm **một lần** cho cả hệ thống, khi cài TaskFlow trên máy chủ của bạn.

### Tạo bot

1. Trong Telegram, mở chat với [@BotFather](https://t.me/BotFather) — tài khoản chính thức của Telegram để tạo bot (có dấu tick xanh).
2. Gửi lệnh `/newbot`. BotFather hỏi tên hiển thị (ví dụ `TaskFlow Notify`), rồi hỏi username.
3. Username phải kết thúc bằng `bot` (ví dụ `taskflow_notify_bot`), dài 5–32 ký tự gồm chữ Latin, số và dấu gạch dưới. Username **không đổi được** về sau.
4. BotFather trả về **token** của bot. Giữ token như mật khẩu: ai có token đều điều khiển được bot. Nếu lộ, dùng lệnh `/token` trong BotFather để tạo token mới.
5. Trên máy chủ, đặt token vào `TELEGRAM_BOT_TOKEN` trong file `.env` (API và notify worker dùng chung), rồi chạy lại `docker compose up -d`.

::: tip
- Giữ **privacy mode** mặc định của bot (đang bật): như vậy là đủ cho TaskFlow.
- **Không đặt webhook** cho bot: Telegram không cho đọc tin nhắn bằng `getUpdates` khi bot có webhook, và nút Kết nối tự động sẽ báo lỗi.
:::

### Lấy Chat ID thủ công

Khi cần kiểm tra bằng tay:

1. Gửi một lệnh cho bot trong nhóm, ví dụ `/start@tên_bot`.
2. Mở `https://api.telegram.org/bot<TOKEN>/getUpdates` (thay `<TOKEN>` bằng token của bot) và tìm `"chat":{"id":…}` — số đó là Chat ID của nhóm. Tin nhắn trong topic có thêm `message_thread_id`: đó là Topic ID.

TaskFlow cũng đọc từ `getUpdates`, nên tin nhắn đã được TaskFlow đọc sẽ không hiện ở đây nữa.

## Tài liệu chính thức của Telegram

- [Bot features: BotFather, privacy mode](https://core.telegram.org/bots/features#botfather)
- [From BotFather to “Hello World”](https://core.telegram.org/bots/tutorial)
- [Bot API: getUpdates, sendMessage](https://core.telegram.org/bots/api#getupdates)
- [Topics in groups](https://telegram.org/blog/topics-in-groups-collectible-usernames)
