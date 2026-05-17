const DEFAULT_TASKS = [
  {
    "id": 1,
    "title": "Reverse C-string",
    "category": "C-string",
    "prompt": "Viết hàm reverse(char str[]) để đảo ngược chuỗi C-string tại chỗ.",
    "hint": "Đếm độ dài chuỗi, dùng 2 con trỏ i và j đổi chỗ từ hai đầu.",
    "solution": "void reverse(char str[]) {\n    int n = 0;\n    while (str[n] != '\\0') n++;\n\n    int i = 0, j = n - 1;\n    while (i < j) {\n        char temp = str[i];\n        str[i] = str[j];\n        str[j] = temp;\n        i++;\n        j--;\n    }\n}"
  },
  {
    "id": 2,
    "title": "Standardize English name",
    "category": "C-string",
    "prompt": "Chuẩn hóa tên: chữ đầu mỗi từ viết hoa, còn lại viết thường, chỉ giữ alphabet, không dư space.",
    "hint": "Dùng biến nw để biết đang bắt đầu từ mới.",
    "solution": "void process(const char *name, char *outstr) {\n    bool nw = true;\n    int j = 0;\n\n    for (int i = 0; name[i] != '\\0'; i++) {\n        char c = name[i];\n\n        if ((c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z')) {\n            if (nw) {\n                if (j > 0) outstr[j++] = ' ';\n                if (c >= 'a' && c <= 'z') c = c - 'a' + 'A';\n                nw = false;\n            } else {\n                if (c >= 'A' && c <= 'Z') c = c - 'A' + 'a';\n            }\n            outstr[j++] = c;\n        } else {\n            nw = true;\n        }\n    }\n    outstr[j] = '\\0';\n}"
  },
  {
    "id": 3,
    "title": "Power recursion",
    "category": "Recursion",
    "prompt": "Viết calculate_power(n, e) tính n^e bằng đệ quy.",
    "hint": "Base case: e == 0 trả 1. Recursive: n * f(n, e - 1).",
    "solution": "int calculate_power(int n, int e) {\n    if (e == 0) return 1;\n    return n * calculate_power(n, e - 1);\n}"
  },
  {
    "id": 4,
    "title": "GCD recursion",
    "category": "Recursion",
    "prompt": "Tìm gcd bằng Euclid recursion.",
    "hint": "gcd(p,q) = gcd(q, p % q), dừng khi q == 0.",
    "solution": "int gcdRecursion(int p, int q) {\n    if (q == 0) return p;\n    return gcdRecursion(q, p % q);\n}"
  },
  {
    "id": 5,
    "title": "GCD iteration",
    "category": "Loop",
    "prompt": "Tìm gcd bằng vòng lặp.",
    "hint": "Cách tốt nhất là Euclid while, nhanh hơn duyệt từ min xuống.",
    "solution": "int gcdIteration(int p, int q) {\n    while (q != 0) {\n        int r = p % q;\n        p = q;\n        q = r;\n    }\n    return p;\n}"
  },
  {
    "id": 6,
    "title": "Recursive strlen",
    "category": "Pointer/C-string",
    "prompt": "Tính độ dài C-string bằng đệ quy.",
    "hint": "Nếu *str == '\\0' trả 0, ngược lại 1 + strLen(str + 1).",
    "solution": "int strLen(char* str) {\n    if (*str == '\\0') return 0;\n    return 1 + strLen(str + 1);\n}"
  },
  {
    "id": 7,
    "title": "Get value at pointer index",
    "category": "Pointer",
    "prompt": "Trả về giá trị tại index k từ con trỏ ptr.",
    "hint": "ptr[k] tương đương *(ptr + k).",
    "solution": "int getValueAtIndex(int *ptr, int k) {\n    return ptr[k];\n}"
  },
  {
    "id": 8,
    "title": "Swap by pointer",
    "category": "Pointer",
    "prompt": "Swap 2 số nguyên thông qua con trỏ.",
    "hint": "Dùng *ptr1 và *ptr2 để truy cập giá trị thật.",
    "solution": "void swap(int *ptr1, int *ptr2) {\n    int temp = *ptr1;\n    *ptr1 = *ptr2;\n    *ptr2 = temp;\n}"
  },
  {
    "id": 9,
    "title": "Create zeros array",
    "category": "Dynamic memory",
    "prompt": "Cấp phát mảng int n phần tử toàn số 0.",
    "hint": "new int[n]() tự khởi tạo 0.",
    "solution": "int* zeros(int n) {\n    if (n <= 0) return nullptr;\n    return new int[n]();\n}"
  },
  {
    "id": 10,
    "title": "Shallow copy array pointer",
    "category": "Pointer",
    "prompt": "Cho newArr trỏ tới cùng vùng nhớ với arr.",
    "hint": "Shallow copy chỉ copy địa chỉ, không cấp phát mới.",
    "solution": "void shallowCopy(int*& newArr, int*& arr) {\n    newArr = arr;\n}"
  },
  {
    "id": 11,
    "title": "Deep copy matrix",
    "category": "Dynamic memory/Matrix",
    "prompt": "Tạo bản copy sâu của ma trận int**.",
    "hint": "Cấp phát từng dòng rồi copy từng phần tử.",
    "solution": "int** deepCopy(int** matrix, int r, int c) {\n    if (r <= 0 || c <= 0 || matrix == nullptr) return nullptr;\n\n    int** newMatrix = new int*[r];\n    for (int i = 0; i < r; i++) {\n        newMatrix[i] = new int[c];\n        for (int j = 0; j < c; j++) {\n            newMatrix[i][j] = matrix[i][j];\n        }\n    }\n    return newMatrix;\n}"
  },
  {
    "id": 12,
    "title": "Delete matrix",
    "category": "Dynamic memory/Matrix",
    "prompt": "Xóa ma trận int** và set về nullptr.",
    "hint": "delete[] từng dòng trước, rồi delete[] matrix.",
    "solution": "void deleteMatrix(int**& matrix, int r) {\n    if (matrix == nullptr) return;\n\n    for (int i = 0; i < r; i++) {\n        delete[] matrix[i];\n    }\n    delete[] matrix;\n    matrix = nullptr;\n}"
  },
  {
    "id": 13,
    "title": "Insert row into matrix",
    "category": "Dynamic memory/Matrix",
    "prompt": "Chèn rowArr vào ma trận tại vị trí row.",
    "hint": "Tạo ma trận mới r+1 dòng, copy trước row, gán row mới, copy phần sau lệch 1.",
    "solution": "void insertRow(int**& matrix, int r, int c, int* rowArr, int row) {\n    if (matrix == nullptr) return;\n    if (row < 0 || row > r) return;\n\n    int** newMatrix = new int*[r + 1];\n    for (int i = 0; i < r + 1; i++) {\n        newMatrix[i] = new int[c];\n\n        for (int j = 0; j < c; j++) {\n            if (i < row) newMatrix[i][j] = matrix[i][j];\n            else if (i == row) newMatrix[i][j] = rowArr[j];\n            else newMatrix[i][j] = matrix[i - 1][j];\n        }\n    }\n\n    for (int i = 0; i < r; i++) delete[] matrix[i];\n    delete[] matrix;\n    matrix = newMatrix;\n}"
  },
  {
    "id": 14,
    "title": "Add SCP addendum",
    "category": "Struct/Dynamic memory",
    "prompt": "Thêm một string addendum vào mảng động obj.addendums.",
    "hint": "Tạo mảng mới size + 1, copy cũ, thêm mới, delete cũ, cập nhật pointer và count.",
    "solution": "void addAddendum(SCP &obj, string addendum) {\n    string* newArr = new string[obj.numAddendums + 1];\n\n    for (int i = 0; i < obj.numAddendums; i++) {\n        newArr[i] = obj.addendums[i];\n    }\n\n    newArr[obj.numAddendums] = addendum;\n    delete[] obj.addendums;\n    obj.addendums = newArr;\n    obj.numAddendums++;\n}"
  },
  {
    "id": 15,
    "title": "Recursive array sum",
    "category": "Recursion/Array",
    "prompt": "Tính tổng mảng bằng đệ quy.",
    "hint": "size == 0 trả 0, còn lại arr[size-1] + recursiveSum(arr, size-1).",
    "solution": "int recursiveSum(int arr[], int size) {\n    if (size == 0) return 0;\n    return arr[size - 1] + recursiveSum(arr, size - 1);\n}"
  },
  {
    "id": 16,
    "title": "Decimal to binary recursion",
    "category": "Recursion/Number",
    "prompt": "Đổi số thập phân sang nhị phân, trả về dạng long int.",
    "hint": "decimal % 2 là digit cuối; kết quả = digit + 10 * f(decimal/2).",
    "solution": "long int decimalToBinary(int decimal_number) {\n    if (decimal_number == 0) return 0;\n    return decimal_number % 2 + 10 * decimalToBinary(decimal_number / 2);\n}"
  },
  {
    "id": 17,
    "title": "Palindrome recursion",
    "category": "Recursion/string",
    "prompt": "Kiểm tra string có palindrome bằng đệ quy.",
    "hint": "Nếu size <= 1 true. Nếu đầu != cuối false. Gọi lại với substring ở giữa.",
    "solution": "bool palindromeRecursion(string s) {\n    if (s.size() <= 1) return true;\n    if (s[0] != s[s.size() - 1]) return false;\n    return palindromeRecursion(s.substr(1, s.size() - 2));\n}"
  },
  {
    "id": 18,
    "title": "Pointer sum",
    "category": "Pointer/Array",
    "prompt": "Tính tổng n phần tử bằng con trỏ.",
    "hint": "Mỗi vòng cộng *ptr rồi ptr++.",
    "solution": "int calcSum(int *ptr, int n) {\n    int sum = 0;\n    for (int i = 0; i < n; i++) {\n        sum += *ptr;\n        ptr++;\n    }\n    return sum;\n}"
  },
  {
    "id": 19,
    "title": "Add value at pointer offset",
    "category": "Pointer",
    "prompt": "Gán giá trị k vào vị trí ptr[n].",
    "hint": "*(ptr + n) = k.",
    "solution": "void add(int *ptr, int n, int k) {\n    *(ptr + n) = k;\n}"
  }
];