nạp 5 url của 5 web muốn crawl
sau đó tạo hàm fetch lấy url của từng web và trả về 1 promise với 2 giá trị là resolve và reject
trong promise tạo một request để get url và nhận kết quả respond nếu respond trả về mã lỗi 200 thì sẽ resume còn nếu ko sẽ tạo một biến tên data và và mỗi lần respond lấy được giữ liệu là 1 chunk thì sẽ nạp liên tục vào hàm data được khai báo và kết quả cuối cùng sẽ được trả về hàm resolve
nếu request chạy quá 10s thì sẽ timeout và in lỗi trả về reject kết thúc promise
tạo hàm gettile sau khi hàm fetch chạy xong và trả kết quả thì sẽ lưu kết quả vào biến html và kiểm tra xem hàm có match với điều kiện title ko nếu ko thì in lỗi
tạo hàm main, khi đã có kết quả ở hàm gettile thì tạo hàm promise allsettle để sau khi lấy tất cả title sẽ lưu vào result
với mỗi kết quả sẽ in ra title nếu có lỗi sẽ in lỗi 
