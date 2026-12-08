window.TQC = {
 "source": "https://hackmd.io/@wiimax/tqc-python",
 "categories": [
  {
   "id": 1,
   "name": "第1類：基本程式設計",
   "problems": [
    {
     "id": "101",
     "title": "整數格式化輸出",
     "desc": [
      "讀入四個整數，每行一個。",
      "每列印兩個數，欄寬 5、欄與欄之間隔一個空白，左右用 | 當邊界。",
      "先印兩列靠右對齊，再印兩列靠左對齊。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "a = int(input())\nb = int(input())\nc = int(input())\nd = int(input())\n\nprint(f\"| {a:5d} {b:5d}|\")\nprint(f\"| {c:5d} {d:5d}|\")\nprint(f\"| {a:<5d} {b:<5d}|\")\nprint(f\"| {c:<5d} {d:<5d}|\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "85\n4\n299\n478\n"
      },
      {
       "input": "1\n2\n3\n4\n"
      },
      {
       "input": "12345\n-7\n0\n99999\n"
      }
     ],
     "files": {}
    },
    {
     "id": "102",
     "title": "浮點數格式化輸出",
     "desc": [
      "讀入四個浮點數，每行一個。",
      "每列印兩個數，欄寬 7、小數取 2 位、兩欄之間隔一個空白，左右用 | 當邊界。",
      "先印兩列靠右對齊，再印兩列靠左對齊。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "a, b, c, d = float(input()), float(input()), float(input()), float(input())\n\nprint(f\"|{a:>7.2f} {b:>7.2f}|\")\nprint(f\"|{c:>7.2f} {d:>7.2f}|\")\nprint(f\"|{a:<7.2f} {b:<7.2f}|\")\nprint(f\"|{c:<7.2f} {d:<7.2f}|\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "23.12\n395.3\n100.4617\n564.329\n"
      },
      {
       "input": "1\n2\n3\n4\n"
      },
      {
       "input": "0.005\n-1.5\n99.999\n1234.5\n"
      }
     ],
     "files": {}
    },
    {
     "id": "103",
     "title": "字串格式化輸出",
     "desc": [
      "讀入四個字串，每行一個。",
      "每列印兩個字串，欄寬 10、兩欄之間隔一個空白，左右用 | 當邊界。",
      "先印兩列靠右對齊，再印兩列靠左對齊。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "a, b, c, d = input(), input(), input(), input()\n\nprint(f\"|{a:>10} {b:>10}|\")\nprint(f\"|{c:>10} {d:>10}|\")\nprint(f\"|{a:<10} {b:<10}|\")\nprint(f\"|{c:<10} {d:<10}|\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "I\nenjoy\nlearning\nPython\n"
      },
      {
       "input": "abcdefghij\nx\nhello\n123\n"
      }
     ],
     "files": {}
    },
    {
     "id": "104",
     "title": "圓形面積計算",
     "desc": [
      "讀入圓的半徑。",
      "依序輸出半徑、周長、面積，都取到小數第 2 位。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "import math\n\nradius = float(input())\n\nprint(f\"Radius = {radius:.2f}\")\nprint(f\"Perimeter = {radius*2*math.pi:.2f}\")\nprint(f\"Area = {radius**2*math.pi:.2f}\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "10\n"
      },
      {
       "input": "2.5\n"
      },
      {
       "input": "0\n"
      }
     ],
     "files": {}
    },
    {
     "id": "105",
     "title": "矩形面積計算",
     "desc": [
      "讀入矩形的高與寬。",
      "依序輸出高、寬、周長、面積，都取到小數第 2 位。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "h = eval(input())\nw = eval(input())\n\nprint(f\"Height = {h:.2f}\")\nprint(f\"Width = {w:.2f}\")\nprint(f\"Perimeter = {h*w*2:.2f}\")\nprint(f\"Area = {h*w:.2f}\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "23.5\n19\n"
      },
      {
       "input": "3\n4\n"
      },
      {
       "input": "0.1\n0.2\n"
      }
     ],
     "files": {}
    },
    {
     "id": "106",
     "title": "公里英哩換算",
     "desc": [
      "讀入跑步花費的分鐘數、秒數，以及距離（公里）。",
      "1 英哩等於 1.6 公里。輸出平均速度（英哩／小時），取到小數第 1 位。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "x = eval(input())\ny = eval(input())\nz = eval(input())\n\nres = (z/1.6) / ((x*60+y)/60/60)\nprint(f\"Speed = {res:.1f}\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "10\n25\n3\n"
      },
      {
       "input": "30\n0\n5\n"
      },
      {
       "input": "1\n40\n0.4\n"
      }
     ],
     "files": {}
    },
    {
     "id": "107",
     "title": "數值計算",
     "desc": [
      "讀入五個數字。",
      "先把五個數字印在同一列，再輸出總和與平均，都取到小數第 1 位。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "num1 = eval(input())\nnum2 = eval(input())\nnum3 = eval(input())\nnum4 = eval(input())\nnum5 = eval(input())\n\nprint( num1, num2, num3, num4, num5)\nres = (num1 + num2 + num3 + num4 + num5)\nprint(f\"Sum = {res:.1f}\")\nprint(f\"Average = {res/5:.1f}\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "20\n40\n60\n80\n100\n"
      },
      {
       "input": "1.5\n2.5\n3\n4\n5\n"
      },
      {
       "input": "-1\n0\n1\n2\n3\n"
      }
     ],
     "files": {}
    },
    {
     "id": "108",
     "title": "座標距離計算",
     "desc": [
      "讀入兩個點的座標 x1、y1、x2、y2。",
      "先印出兩個座標，再輸出兩點的距離，取到小數第 4 位。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "x1=eval(input())\ny1=eval(input())\nx2=eval(input())\ny2=eval(input())\n\nprint(f'( {x1} , {y1} )')\nprint(f'( {x2} , {y2} )')\nprint(f\"Distance = {((x1-x2)**2+(y1-y2)**2)**0.5:.4f}\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "2\n1\n5.5\n8\n"
      },
      {
       "input": "0\n0\n3\n4\n"
      },
      {
       "input": "-1\n-1\n1\n1\n"
      }
     ],
     "files": {}
    },
    {
     "id": "109",
     "title": "正五邊形面積計算",
     "desc": [
      "讀入正五邊形的邊長 s。",
      "面積 = 5 × s² ÷ (4 × tan(π ÷ 5))，輸出到小數第 4 位。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "import math\n\ns = eval(input())\narea = (5*(s**2))/(4*math.tan(math.pi/5))\nprint(f\"Area = {area:.4f}\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "5\n"
      },
      {
       "input": "1\n"
      },
      {
       "input": "2.5\n"
      }
     ],
     "files": {}
    },
    {
     "id": "110",
     "title": "正 n 邊形面積計算",
     "desc": [
      "讀入邊數 n 與邊長 s。",
      "面積 = n × s² ÷ (4 × tan(π ÷ n))，輸出到小數第 4 位。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "import math\n\nn = float(input())\ns = float(input())\n\nres = ( n*(s**2)) / (4*math.tan(math.pi/n) )\nprint(f\"Area = {res:.4f}\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "8\n6\n"
      },
      {
       "input": "3\n1\n"
      },
      {
       "input": "5\n5\n"
      }
     ],
     "files": {}
    }
   ]
  },
  {
   "id": 2,
   "name": "第2類：選擇敘述",
   "problems": [
    {
     "id": "201",
     "title": "偶數判斷",
     "desc": [
      "讀入一個整數，判斷它是不是偶數，並輸出對應的英文句子。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "n = int(input())\n\nprint(\n    f\"{n} is an even number.\" if n  % 2 == 0 else\n    f\"{n} is not an even number.\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "56\n"
      },
      {
       "input": "21\n"
      },
      {
       "input": "0\n"
      }
     ],
     "files": {}
    },
    {
     "id": "202",
     "title": "倍數判斷",
     "desc": [
      "讀入一個整數。",
      "判斷它是 3 和 5 的公倍數、只是 3 的倍數、只是 5 的倍數，或都不是，並輸出對應的英文句子。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "x = int(input())\n\nif x % 15 == 0:\n    print(f\"{x} is a multiple of 3 and 5.\")\nelif x % 3 == 0:\n    print(f\"{x} is a multiple of 3.\")\nelif x % 5 == 0:\n    print(f\"{x} is a multiple of 5.\")\nelse:\n    print(f\"{x} is not a multiple of 3 or 5.\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "55\n"
      },
      {
       "input": "36\n"
      },
      {
       "input": "15\n"
      },
      {
       "input": "91\n"
      }
     ],
     "files": {}
    },
    {
     "id": "203",
     "title": "閏年判斷",
     "desc": [
      "讀入一個西元年份，判斷是不是閏年。",
      "能被 400 整除，或能被 4 整除但不能被 100 整除，就是閏年。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "n = int(input())\n\nif n % 400 == 0:\n    print(f\"{n} is a leap year.\")\nelif n % 100 == 0:\n    print(f\"{n} is not a leap year.\")\nelif n % 4 == 0:\n    print(f\"{n} is a leap year.\")\nelse:\n    print(f\"{n} is not a leap year.\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "1992\n"
      },
      {
       "input": "2010\n"
      },
      {
       "input": "1900\n"
      },
      {
       "input": "2000\n"
      }
     ],
     "files": {}
    },
    {
     "id": "204",
     "title": "算術運算",
     "desc": [
      "讀入兩個整數 a、b 與一個運算符號。",
      "符號是 +、-、*、/、//、% 其中之一，輸出運算結果。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "a, b, s=int(input()), int(input()), input()\n\nif s == '+':\n    print(a+b)\nelif s == '-':\n    print(a-b)\nelif s == '*':\n    print(a*b)\nelif s == '//':\n    print(a//b)\nelif s == '%':\n    print(a%b)\nelse:\n    print(a/b)\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "30\n20\n*\n"
      },
      {
       "input": "7\n2\n//\n"
      },
      {
       "input": "7\n2\n%\n"
      },
      {
       "input": "7\n2\n/\n"
      },
      {
       "input": "5\n3\n-\n"
      },
      {
       "input": "1\n2\n+\n"
      }
     ],
     "files": {}
    },
    {
     "id": "205",
     "title": "字元判斷",
     "desc": [
      "讀入一個字元。",
      "判斷它是數字、英文字母，還是符號，並輸出對應的英文句子。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "n = input()\nif n.isdigit():\n    print(f\"{n} is a number.\")\nelif n.isalpha():\n    print(f'{n} is an alphabet.')\nelse:\n    print(f'{n} is a symbol.')\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "1\n"
      },
      {
       "input": "A\n"
      },
      {
       "input": "$\n"
      }
     ],
     "files": {}
    },
    {
     "id": "206",
     "title": "等級判斷",
     "desc": [
      "讀入一個 0 到 100 的分數。",
      "80 以上是 A、70 到 79 是 B、60 到 69 是 C，其餘是 F。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "a = int(input())\n\nif a >= 80 and a <= 100:\n    print('A')\nelif a >= 70:\n    print('B')\nelif a >= 60:\n    print('C')\nelse:\n    print('F')\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "80\n"
      },
      {
       "input": "73\n"
      },
      {
       "input": "65\n"
      },
      {
       "input": "49\n"
      },
      {
       "input": "100\n"
      }
     ],
     "files": {}
    },
    {
     "id": "207",
     "title": "折扣方案",
     "desc": [
      "讀入消費金額。",
      "滿 8000 打 95 折、滿 18000 打 9 折、滿 28000 打 8 折、滿 38000 打 7 折，輸出實付金額。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "n = int(input())\nif n >= 38000: print(n*0.7)\nelif n >= 28000: print(n*0.8)\nelif n >= 18000: print(n*0.9)\nelif n >= 8000: print(n*0.95)\nelse: print(n)\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "8000\n"
      },
      {
       "input": "12000\n"
      },
      {
       "input": "18000\n"
      },
      {
       "input": "28000\n"
      },
      {
       "input": "38000\n"
      },
      {
       "input": "500\n"
      }
     ],
     "files": {}
    },
    {
     "id": "208",
     "title": "十進位換算",
     "desc": [
      "讀入一個 0 到 15 的十進位整數。",
      "輸出它對應的一位十六進位數字：10 到 15 輸出 A 到 F，其餘照原數字輸出。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "num = int(input())\n\nif num == 10:\n    print('A')\nelif num == 11:\n    print('B')\nelif num == 12:\n    print('C')\nelif num == 13:\n    print('D')\nelif num == 14:\n    print('E')\nelif num == 15:\n    print('F')\nelse:\n    print(num)\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "11\n"
      },
      {
       "input": "13\n"
      },
      {
       "input": "15\n"
      },
      {
       "input": "8\n"
      },
      {
       "input": "10\n"
      }
     ],
     "files": {}
    },
    {
     "id": "209",
     "title": "距離判斷",
     "desc": [
      "有一個圓心在 (5, 6)、半徑 15 的圓。",
      "讀入一個點的 x、y 座標，點在圓內（含圓上）輸出 Inside，否則輸出 Outside。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "x= int(input())\ny= int(input())\nprint(\n    'Inside' if ((x-5)**2+(y-6)**2)**0.5 <= 15 else 'Outside'\n    )\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "7\n20\n"
      },
      {
       "input": "30\n35\n"
      },
      {
       "input": "5\n6\n"
      },
      {
       "input": "5\n21\n"
      }
     ],
     "files": {}
    },
    {
     "id": "210",
     "title": "三角形判斷",
     "desc": [
      "讀入三個邊長。",
      "任兩邊之和都大於第三邊才能組成三角形：可以就輸出周長，不行就輸出 Invalid。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "side1 = eval(input())\nside2 = eval(input())\nside3 = eval(input())\n\npatten = side1 < (side2 + side3) and side2 < (side1 + side3) and side3 < (side1 + side2)\nif patten == True:\n    print(side1 + side2 + side3)\nelse:\n    print('Invalid')\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "side1 = eval(input())\nside2 = eval(input())\nside3 = eval(input())\n\npatten = side1 < (side2+side3) and side2 < (side1+side3) and side3 < (side1+side2)\nprint( side1+side2+side3 if patten else 'Invalid' )\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "5\n6\n13\n"
      },
      {
       "input": "1\n1\n1\n"
      },
      {
       "input": "3\n4\n5\n"
      },
      {
       "input": "2.5\n2.5\n4\n"
      }
     ],
     "files": {}
    }
   ]
  },
  {
   "id": 3,
   "name": "第3類：迴圈敘述",
   "problems": [
    {
     "id": "301",
     "title": "迴圈整數連加",
     "desc": [
      "讀入兩個正整數 a、b（a 小於 b）。",
      "輸出從 a 加到 b 的總和。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "a = int(input())\nb = int(input())\nres = 0\nfor i in range(a,b+1):\n    res += i\nprint(res)\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "66\n666\n"
      },
      {
       "input": "1\n10\n"
      },
      {
       "input": "5\n5\n"
      }
     ],
     "files": {}
    },
    {
     "id": "302",
     "title": "迴圈偶數連加",
     "desc": [
      "讀入兩個正整數 a、b（a 小於 b）。",
      "輸出 a 到 b 之間所有偶數的總和。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "a = int(input())\nb = int(input())\n\ncount = 0\nfor i in range(a, b+1):\n    if i % 2 == 0:\n        count += i\nprint(count)\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "a,b = int(input()), int(input())\n\nlst = []\nfor i in range(a , b+1):\n    if i % 2 == 0:\n        lst.append(i)\nres = sum(lst)\nprint(res)\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "a,b = int(input()), int(input())\n\nprint(\n    sum(\n        [ i for i in range(a , b+1) if i % 2 == 0 ]\n    ))\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "a, b = int(input()), int(input())\nsum = 0\n\nfor i in range(a, b+1):\n    sum += i if i%2==0 else 0\n\nprint(sum)\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "14\n1144\n"
      },
      {
       "input": "1\n10\n"
      },
      {
       "input": "3\n3\n"
      }
     ],
     "files": {}
    },
    {
     "id": "303",
     "title": "迴圈數值相乘",
     "desc": [
      "讀入一個正整數 n。",
      "印出 n 列：第 i 列依序是 i×1 到 i×i，每個數字欄寬 4。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "n = int(input())\n\nc = 0\nfor i in range(1, n + 1):\n    for j in range(1, i+1):\n        c = i*j\n        print(f\"{c:4d}\", end='')\n    print()\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "5\n"
      },
      {
       "input": "1\n"
      },
      {
       "input": "9\n"
      }
     ],
     "files": {}
    },
    {
     "id": "304",
     "title": "迴圈倍數總和",
     "desc": [
      "讀入一個正整數 a。",
      "輸出 1 到 a 之間所有 5 的倍數的總和。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "a = int(input())\ntotal = 0\n\nfor i in range(1, a+1):\n    total += i if i % 5 == 0 else 0\n\nprint(total)\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "n = int(input())\nlst = []\nfor i in range(n+1):\n    if i % 5 ==0:\n        lst.append(i)\nprint(sum(lst))\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "print(\n    sum( i for i in range(int(input())+1) if i % 5 == 0 )\n)\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "21\n"
      },
      {
       "input": "4\n"
      },
      {
       "input": "100\n"
      }
     ],
     "files": {}
    },
    {
     "id": "305",
     "title": "數字反轉",
     "desc": [
      "讀入一個正整數，把它的數字順序反過來輸出。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "n = input()\nprint( n[::-1] )\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "31283\n"
      },
      {
       "input": "1200\n"
      },
      {
       "input": "7\n"
      }
     ],
     "files": {}
    },
    {
     "id": "306",
     "title": "迴圈階乘計算",
     "desc": [
      "讀入一個正整數 n，輸出 n 的階乘。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "n = int(input())\n\nfact = 1\nfor i in range(1, n+1):\n    fact *= i\n\nprint(fact)\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "import math\n\nn = int(input())\n\nprint( math.factorial(n))\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "15\n"
      },
      {
       "input": "1\n"
      },
      {
       "input": "5\n"
      }
     ],
     "files": {}
    },
    {
     "id": "308",
     "title": "迴圈位數加總",
     "desc": [
      "第一行是筆數 n，接著有 n 行，每行一個正整數。",
      "對每個數字，輸出它各個位數的總和。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "n = int(input())\n\nfor _ in range(n):\n    num = input()\n    res = sum(int(d) for d in list(num))\n    print(f\"Sum of all digits of {num} is {res}\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "n = int(input())\n\nfor i in range(n):\n    res = 0\n    a =  input()\n    for i in a:\n        res += int(i)\n    print(f\"Sum of all digits of {a} is {res}\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "n = int(input())\n\nfor _ in range(n):\n    lst = []\n    num = input()\n    for d in list(num):\n        lst.append(int(d))\n    sum_of_digits = sum(lst)\n    print(f\"Sum of all digits of {num} is {sum_of_digits}\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "3\n98765\n32412\n0\n"
      },
      {
       "input": "1\n5\n"
      }
     ],
     "files": {}
    },
    {
     "id": "310",
     "title": "迴圈公式計算",
     "desc": [
      "讀入一個正整數 n。",
      "計算 i 從 2 到 n 時，1 ÷ (√(i−1) + √i) 的總和，輸出到小數第 4 位。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "n = int(input())\n\ntotal_sum = 0\nfor i in range(2,n+1):\n    total_sum += 1 / ((i-1)**0.5 + (i**0.5))\n\nprint(f\"{total_sum:.4f}\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "n = int(input())\n\ntotal_sum = sum(\n    1 / ((i-1)**0.5 + (i**0.5)) for i in range(2, n+1)\n)\n\nprint(f\"{total_sum:.4f}\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "8\n"
      },
      {
       "input": "2\n"
      },
      {
       "input": "100\n"
      }
     ],
     "files": {}
    }
   ]
  },
  {
   "id": 4,
   "name": "第4類：進階控制流程",
   "problems": [
    {
     "id": "402",
     "title": "不定數迴圈－最小值",
     "desc": [
      "不斷讀入整數，直到讀到 9999 為止。",
      "輸出 9999 之前所有數字的最小值。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "n = []\nwhile True:\n    num = int(input())\n    if num == 9999:\n        break\n    n.append(num)\nprint(min(n))\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "n = []\nwhile True:\n    if (num := int(input())) == 9999:\n        break\n    n.append(num)\nprint(min(n))\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "29\n100\n39\n9999\n"
      },
      {
       "input": "-5\n3\n9999\n"
      },
      {
       "input": "7\n9999\n"
      }
     ],
     "files": {}
    },
    {
     "id": "404",
     "title": "數字反轉判斷",
     "desc": [
      "讀入一個正整數，把它的數字順序反過來輸出。",
      "輸入是 0 時直接輸出 0。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "n = input()\n\nif int(n) == 0:\n    print(n)\nelse:\n    print(n[::-1])\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "n = input()\n\nif int(n) == 0:\n    print(0)\nelse:\n    print(int(n[::-1]))\n",
       "status": "differs",
       "note": "測資 2"
      },
      {
       "code": "n = int(input())\nprint( n if n == 0 else str(n)[::-1])\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "n = input()\nprint( 0 if int(n) == 0 else n[::-1])\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "31283\n"
      },
      {
       "input": "1040\n"
      },
      {
       "input": "0\n"
      }
     ],
     "files": {}
    },
    {
     "id": "406",
     "title": "不定數迴圈－BMI 計算",
     "desc": [
      "不斷讀入身高（公分）與體重（公斤），讀到 -9999 就結束。",
      "每組輸出 BMI（小數 2 位）與狀態。",
      "BMI 小於 18.5 是 under weight、小於 25 是 normal、小於 30 是 over weight，其餘是 fat。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "while True:\n    h = eval(input())\n    if h == -9999:\n        break\n    w = eval(input())\n    if w == -9999:\n        break\n\n    bmi = w / (h/100)**2\n\n    if bmi >= 30:\n        state = \"fat\"\n    elif bmi >= 25:\n        state = \"over weight\"\n    elif bmi >= 18.5:\n        state = \"normal\"\n    else:\n        state = \"under weight\"\n\n    print(f\"BMI: {bmi:.2f}\")\n    print(f\"State: {state}\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "while True:\n    if (h := eval(input())) == -9999:\n        break\n    if (w := eval(input())) == -9999:\n        break\n    # Python 象鼻運算子，先求值>賦值>再判斷\n\n    bmi = w / (h/100)**2\n    print(f\"BMI: {bmi:.2f}\")\n\n    if bmi >= 30:\n        print(\"State: fat\")\n    elif bmi >= 25:\n        print(\"State: over weight\")\n    elif bmi >= 18.5:\n        print(\"State: normal\")\n    else:\n        print(\"State: under weight\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "while True:\n    d = [float(input()), None]\n    if d[0] == -9999:\n        break\n    d[1] = float(input())\n    if d[1] == -9999:\n        break\n\n    bmi = d[1] / (d[0] / 100) ** 2\n    state = (\n        \"fat\" if bmi >= 30 else\n        \"over weight\" if bmi >= 25 else\n        \"normal\" if bmi >= 18.5 else\n        \"under weight\"\n    )\n    print(f\"BMI: {bmi:.2f}\\nState: {state}\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "176\n80\n170\n100\n-9999\n"
      },
      {
       "input": "160\n45\n-9999\n"
      },
      {
       "input": "180\n60\n175\n-9999\n"
      }
     ],
     "files": {}
    },
    {
     "id": "408",
     "title": "奇偶數個數計算",
     "desc": [
      "讀入十個整數。",
      "輸出其中偶數與奇數各有幾個。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "lst = []\nfor _ in range(10):\n    lst.append(int(input()))\n\nres = []\nfor x in lst:\n    if x % 2 == 0:\n        res.append(x)\n\neven_count = len(res)\nodd_count = 10 - even_count\n\nprint(f\"Even numbers: {even_count}\")\nprint(f\"Odd numbers: {odd_count}\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "lst = [int(input()) for _ in range(10)]\neven_count = sum( 1 for x in lst if x % 2 == 0 )\nprint(f\"Even numbers: {even_count}\")\nprint(f\"Odd numbers: {10 - even_count}\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "lst = [int(input()) for _ in range(10)]\neven_count = len([x for x in lst if x % 2 == 0])\nprint(f\"Even numbers: {even_count}\")\nprint(f\"Odd numbers: {10 - even_count}\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "69\n48\n19\n91\n83\n22\n18\n37\n82\n40\n"
      },
      {
       "input": "1\n3\n5\n7\n9\n11\n13\n15\n17\n19\n"
      },
      {
       "input": "0\n2\n4\n6\n8\n10\n12\n14\n16\n18\n"
      }
     ],
     "files": {}
    },
    {
     "id": "410",
     "title": "繪製等腰三角形",
     "desc": [
      "讀入一個正整數 n。",
      "用 * 印出高度為 n 的等腰三角形，每列置中，第 i 列有 2i−1 顆星。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "n = int(input())\n\nfor i in range(1, n+1):\n    print( ' '*(n-i) + '*'*(2*i-1) )\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "7\n"
      },
      {
       "input": "1\n"
      },
      {
       "input": "4\n"
      }
     ],
     "files": {}
    }
   ]
  },
  {
   "id": 5,
   "name": "第5類：函式(Function)",
   "problems": [
    {
     "id": "502",
     "title": "乘積",
     "desc": [
      "寫一個函式 compute(x, y)，回傳 x 乘 y。",
      "讀入兩個整數，輸出 compute 的結果。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "def compute(x, y):\n    return x * y\n\nx = int(input())\ny = int(input())\nprint( compute(x, y) )\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "56\n11\n"
      },
      {
       "input": "0\n5\n"
      },
      {
       "input": "-3\n7\n"
      }
     ],
     "files": {}
    },
    {
     "id": "504",
     "title": "次方計算",
     "desc": [
      "寫一個函式 compute(x, y)，回傳 x 的 y 次方。",
      "讀入兩個整數，輸出 compute 的結果。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "def compute(x, y):\n    return x**y\n\nx = int(input())\ny = int(input())\nprint( compute(x, y) )\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "14\n3\n"
      },
      {
       "input": "2\n10\n"
      },
      {
       "input": "5\n0\n"
      }
     ],
     "files": {}
    },
    {
     "id": "506",
     "title": "一元二次方程式",
     "desc": [
      "讀入 a、b、c 三個整數，代表方程式 ax² + bx + c = 0。",
      "寫函式 compute 求解：兩個實根就輸出兩個根，重根輸出一個，沒有實根輸出 Your equation has no root."
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "a = int(input())\nb = int(input())\nc = int(input())\n\ndef compute(a, b, c):\n    D = b**2 - 4*a*c\n    if D < 0:\n        return 'Your equation has no root.'\n    elif D == 0:\n        r = -b / (2*a)\n        return f\"{r}\"\n    else:\n        r1 = (-b + D**0.5) / (2*a)\n        r2 = (-b - D**0.5) / (2*a)\n        return f\"{r1}, {r2}\"\n\nprint( compute(a, b, c) )\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "2\n-3\n1\n"
      },
      {
       "input": "9\n9\n8\n"
      },
      {
       "input": "1\n2\n1\n"
      },
      {
       "input": "1\n0\n-4\n"
      }
     ],
     "files": {}
    },
    {
     "id": "508",
     "title": "最大公因數",
     "desc": [
      "讀入一行用逗號分隔的兩個正整數 x,y。",
      "寫函式 compute(x, y) 回傳兩數的最大公因數並輸出。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "def compute(x, y):\n    while y:\n        x, y = y, x % y\n    return x\n\nx,y = eval(input())\nprint( compute(x, y) )\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "import math\n\ndef compute(x, y):\n    return math.gcd(x,y)\n\nx,y = eval(input())\nprint( compute(x, y) )\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "12,8\n"
      },
      {
       "input": "17,5\n"
      },
      {
       "input": "100,75\n"
      }
     ],
     "files": {}
    },
    {
     "id": "510",
     "title": "費氏數列",
     "desc": [
      "讀入一個正整數 n。",
      "寫函式 compute(n)，輸出費氏數列的前 n 項，每項後面接一個空白。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "def compute(n):\n    f = []\n    a, b = 0, 1\n    for _ in range(n):\n        f.append(a)\n        a, b = b, a + b\n    return f\n\nn = int(input())\nprint( *compute(n), '')\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "def compute(n):\n    a, b = 0, 1\n    # a：目前要輸出的費氏數\n    # b：下一個費氏數\n    # 初始值設定為 0, 1\n\n    for _ in range(n):\n        yield a\n        # yield 會「產生」目前的 a\n        # 並暫停函式執行，等待下一次取值時再繼續\n\n        a, b = b, a + b\n        # 同時更新 a 與 b\n        # 新的 a = 原本的 b\n        # 新的 b = 原本的 a + b（下一個費氏數）\n\nn = int(input())\nprint(*compute(n),'')\n# compute(n) 會逐個產生費氏數列的數值\n# * 表示將產生的數值「展開」\n# 等同於 print(0, 1, 1, 2, 3, ..., '')，最後有個空格\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "def compute(n):\n  a, b = 0, 1\n  for _ in range(n):\n    print(a, end=' ')\n    a, b = b, a + b\n\nnum = int(input())\ncompute(num)\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "def fib(k):\n  if k == 0:\n    return 0\n  elif k == 1:\n    return 1\n  else:\n    return fib(k - 1) + fib(k - 2)\n\ndef compute(n):\n  for i in range(n):\n    print(fib(i), end=' ')\n\n\nnum = int(input())\ncompute(num)\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "10\n"
      },
      {
       "input": "1\n"
      },
      {
       "input": "20\n"
      }
     ],
     "files": {}
    }
   ]
  },
  {
   "id": 6,
   "name": "第6類：串列(List)的運作(一維、二維以及多維)",
   "problems": [
    {
     "id": "602",
     "title": "撲克牌總和",
     "desc": [
      "讀入五張撲克牌的牌面（2 到 10、J、Q、K、A）。",
      "A 算 1 點、J 算 11、Q 算 12、K 算 13，輸出五張牌的點數總和。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "res = 0\nfor _ in range(5):\n    n = input()\n    if n == 'J': n = 11\n    elif n == 'Q': n = 12\n    elif n == 'K': n = 13\n    elif n == 'A': n = 1\n    else: n = int(n)\n    res += n\nprint(res)\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "# poke1 = input()\n# poke2 = input()\n# poke3 = input()\n# poke4 = input()\n# poke5 = input()\n# poke = [poke1, poke2, poke3, poke4, poke5]\npoke = [ input() for _ in range(5) ]\n\nn = []\nfor i in poke:\n    if i == 'J':\n        n.append(11)\n    elif i == 'Q':\n        n.append(12)\n    elif i == 'K':\n        n.append(13)\n    elif i == 'A':\n        n.append(1)\n    else:\n        n.append(int(i))\nprint(sum(n))\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "# 建立字典對應牌面數值\ncard_values = {'A': 1, 'J': 11, 'Q': 12, 'K': 13}\n\ntotal = 0\nfor i in range(5):\n    card = input().strip()  # 讀取輸入並去掉空白\n    if card in card_values:  # 如果是字母牌\n        total += card_values[card]\n    else:  # 否則轉成數字\n        total += int(card)\n\nprint(total)\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "5\n10\nK\n3\nA\n"
      },
      {
       "input": "A\nJ\nQ\nK\n2\n"
      },
      {
       "input": "2\n3\n4\n5\n6\n"
      }
     ],
     "files": {}
    },
    {
     "id": "604",
     "title": "眾數",
     "desc": [
      "讀入十個整數。",
      "輸出出現最多次的數字（眾數），以及它出現的次數。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "lst = [ int(input()) for _ in range(10) ]\nwc = {w: lst.count(w) for w in lst}\nres = max(wc, key=wc.get)\nprint(res)\nprint(wc[res])\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "import statistics\n\nd = [ int(input()) for _ in range(10)]\nmode = statistics.mode(d)\n\nprint(mode)\nprint(d.count(mode))\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "lst = [ int(input()) for _ in range(10) ]\n\nd = {} # 建立數字出現次數的字典\nfor i in lst:\n    if i in d:\n        d[i] += 1\n    else:\n        d[i] = 1\nmode = max(d, key=d.get)\nprint(mode)\nprint(d[mode])\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "lst = [ int(input()) for _ in range(10) ]\nmode = max(set(lst), key=lst.count) #找出眾數,即出現次數最多的數字,set()用來去除重複值,key=lst.count用來計算每個數字出現的次數,並回傳出現次數最多的數字\nprint(mode)\nprint(lst.count(mode)) #計算眾數出現的次數\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "34\n18\n22\n32\n18\n29\n30\n38\n42\n18\n"
      },
      {
       "input": "1\n1\n2\n2\n2\n3\n3\n3\n3\n4\n"
      }
     ],
     "files": {}
    },
    {
     "id": "606",
     "title": "二維串列行列數",
     "desc": [
      "讀入列數 rows 與行數 cols。",
      "印出 rows × cols 的表格，第 r 列第 c 行的值是 c − r，每個值欄寬 4。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "def compute(rows, cols):\n    for r in range(rows):\n        for c in range(cols):\n            val = c - r\n            print(f\"{val:4}\", end=\"\")\n        print()\n\nrows = int(input())\ncols = int(input())\ncompute(rows, cols)\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "rows, cols = int(input()), int(input())\n\nfor r in range(rows):\n    for c in range(cols):\n        print(f'{c-r:4}', end='')\n    print()\n\ndef compute():\n    pass\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "5\n10\n"
      },
      {
       "input": "1\n1\n"
      },
      {
       "input": "3\n4\n"
      }
     ],
     "files": {}
    },
    {
     "id": "608",
     "title": "最大最小值索引",
     "desc": [
      "讀入九個整數，依序填入 3 × 3 的二維串列。",
      "輸出最大值與最小值，以及它們各自的索引 (列, 行)。"
     ],
     "ref": 1,
     "solutions": [
      {
       "code": "d = [\n    [int(input()), int(input()), int(input()),],\n    [int(input()), int(input()), int(input()),],\n    [int(input()), int(input()), int(input()),]\n    ]\n\nmax_v, max_i = 0, ()\nmin_v, min_i = 1000000000000, ()\n\nfor i in range(3):\n    for j in range(3):\n        if d[i][j] > max_v:\n            max_v = d[i][j]\n            max_i = (i,j)\n        elif d[i][j] < min_v:\n            min_v = d[i][j]\n            min_i = (i,j)\n\nprint(f\"Index of the largest number {max_v} is: {max_i}\")\nprint(f\"Index of the smallest number {min_v} is: {min_i}\")\n",
       "status": "differs",
       "note": "測資 2"
      },
      {
       "code": "# martix = [[1,2,3],[4,5,6],[7,8,9]]\n# matrix = []\n# for i in range(3):\n#     row = []\n#     for j in range(3):\n#         row.append(int(input()))\n#     matrix.append(row)\nmatrix = [ [ int(input()) for _ in range(3) ]\n            for _ in range(3) ]\n\nmax_value = matrix[0][0]\nmin_value = matrix[0][0]\nmax_index = (0, 0)\nmin_index = (0, 0)\nfor i in range(3):\n    for j in range(3):\n        if matrix[i][j] > max_value:\n            max_value = matrix[i][j]\n            max_index = (i, j)\n        if matrix[i][j] < min_value:\n            min_value = matrix[i][j]\n            min_index = (i, j)\n\nprint(f\"Index of the largest number {max_value} is: {max_index}\")\nprint(f\"Index of the smallest number {min_value} is: {min_index}\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "matrix = [ [ int(input()) for _ in range(3) ] for _ in range(3) ]\n\nfor i,v in enumerate(matrix):\n    for j,k in enumerate(v):\n        if i==0 and j==0:\n            max_value = k\n            min_value = k\n            max_index = (i,j)\n            min_index = (i,j)\n        else:\n            if k > max_value:\n                max_value = k\n                max_index = (i,j)\n            if k < min_value:\n                min_value = k\n                min_index = (i,j)\nprint(f\"Index of the largest number {max_value} is: {max_index}\")\nprint(f\"Index of the smallest number {min_value} is: {min_index}\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "matrix = [[int(input()) for _ in range(3)] for _ in range(3)]\n\n# 直接展開成\" (值, (i,j)) \"清單，找最大/最小即可\npairs = [(matrix[i][j], (i, j)) for i in range(3) for j in range(3)]\n\nmax_value, max_index = max(pairs, key=lambda x: x[0])\nmin_value, min_index = min(pairs, key=lambda x: x[0])\n\nprint(f\"Index of the largest number {max_value} is: {max_index}\")\nprint(f\"Index of the smallest number {min_value} is: {min_index}\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "6\n4\n8\n39\n12\n3\n-3\n49\n33\n"
      },
      {
       "input": "1\n2\n3\n4\n5\n6\n7\n8\n9\n"
      },
      {
       "input": "5\n5\n5\n5\n9\n5\n1\n5\n5\n"
      }
     ],
     "files": {}
    },
    {
     "id": "610",
     "title": "平均溫度",
     "desc": [
      "讀入四週、每週三天的溫度，共 12 個數字。",
      "每週先印 Week n:，每天用 Day n: 當輸入提示。",
      "最後輸出平均溫度（小數 2 位）、最高溫與最低溫。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "lst = []\nfor w in range(1,5):\n  print(f\"Week {w}:\")\n  for d in range(1,4):\n    x = eval(input(f\"Day {d}:\"))\n    lst.append(x)\n\nres = sum(lst)/len(lst)\nprint(f\"Average: {res:.2f}\")\nprint(f\"Highest: {max(lst)}\")\nprint(f\"Lowest: {min(lst)}\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "dict_week = {\n    'Week 1': {\n    'Day 1': eval(input('Week 1:\\nDay 1:')),\n    'Day 2': eval(input('Day 2:')),\n    'Day 3': eval(input('Day 3:')),\n    },\n    'Week 2': {\n    'Day 1': eval(input('Week 2:\\nDay 1:')),\n    'Day 2': eval(input('Day 2:')),\n    'Day 3': eval(input('Day 3:')),\n    },\n    'Week 3': {\n    'Day 1': eval(input('Week 3:\\nDay 1:')),\n    'Day 2': eval(input('Day 2:')),\n    'Day 3': eval(input('Day 3:')),\n    },\n    'Week 4': {\n    'Day 1': eval(input('Week 4:\\nDay 1:')),\n    'Day 2': eval(input('Day 2:')),\n    'Day 3': eval(input('Day 3:')),\n    }}\n\ntotal = 0\naverage = 0\nhigh = 0\nlow = 100\nfor w in dict_week:\n    for d in dict_week[week]:\n        score = dict_week[w][d]\n        total += score\n        if score > high:\n            high = score\n        if score < low:\n            low = score\naverage = total / 12\n\nprint(f\"Average: {average:.2f}\")\nprint(f\"Highest: {high}\")\nprint(f\"Lowest: {low}\")\n",
       "status": "error",
       "note": "NameError: name 'week' is not defined"
      }
     ],
     "tests": [
      {
       "input": "23.1\n25.3\n24.8\n22.9\n26.4\n27.1\n21.5\n20.8\n23.3\n25.0\n24.2\n26.7\n"
      },
      {
       "input": "10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n"
      }
     ],
     "files": {}
    }
   ]
  },
  {
   "id": 7,
   "name": "第7類：數組（Tuple）、集合（Set）以及詞典（Dictionary）",
   "problems": [
    {
     "id": "702",
     "title": "數組合併排序",
     "desc": [
      "分兩次讀入整數建立兩個 tuple，每次讀到 -9999 結束。",
      "印出合併後的 tuple，再印出由小到大排序後的 list。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "t1 = ()\nt2 = ()\n\nprint(\"Create tuple1:\")\nwhile True:\n    n = int(input())\n    if n == -9999:\n        break\n    t1 += (n,)\n\nprint(\"Create tuple2:\")\nwhile True:\n    n = int(input())\n    if n == -9999:\n        break\n    t2 += (n,)\n\nct = t1 + t2\nprint(f\"Combined tuple before sorting: {ct}\")\n\ncl = list(ct)\ncl.sort()\nprint(f\"Combined list after sorting: {cl}\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "print(\"Create tuple1:\")\n# 直到讀取到字串 \"-9999\" 時自動停止\nt1 = tuple(int(x) for x in iter(input, \"-9999\"))\n\nprint(\"Create tuple2:\")\nt2 = tuple(int(x) for x in iter(input, \"-9999\"))\n\nt = t1 + t2\nprint(f\"Combined tuple before sorting: {t}\")\nprint(f\"Combined list after sorting: {sorted(t)}\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "tuple1, tuple2 = (), ()\n\nprint(\"Create tuple1:\")\nwhile True:\n    if (n := int(input())) == -9999: break\n    tuple1 += (n,)\n\nprint(\"Create tuple2:\")\nwhile True:\n    if (n := int(input())) == -9999: break\n    tuple2 += (n,)\n\ncombined_tuple = tuple1 + tuple2\ncombined_list = list(combined_tuple)\ncombined_list.sort()\nprint(f\"Combined tuple before sorting: {combined_tuple}\")\nprint(f\"Combined list after sorting: {combined_list}\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "9\n0\n-1\n3\n8\n-9999\n28\n16\n39\n56\n78\n88\n-9999\n"
      },
      {
       "input": "1\n-9999\n2\n-9999\n"
      }
     ],
     "files": {}
    },
    {
     "id": "704",
     "title": "集合條件判斷",
     "desc": [
      "不斷讀入整數加進集合，讀到 -9999 結束。",
      "輸出集合的元素個數、最大值、最小值與總和。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "set1 = set()\nwhile True:\n    n = int(input())\n    if n == -9999:\n        break\n    set1.add(n)\n\nprint(f\"Length: {len(set1)}\")\nprint(f\"Max: {max(set1)}\")\nprint(f\"Min: {min(set1)}\")\nprint(f\"Sum: {sum(set1)}\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "# 直到讀取到字串 \"-9999\" 時自動停止，不需寫任何 while 或 break\ns = {int(x) for x in iter(input, \"-9999\")}\n\nprint(f'Length: {len(s)}')\nprint(f'Max: {max(s)}')\nprint(f'Min: {min(s)}')\nprint(f'Sum: {sum(s)}')\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "set1 = set()\nwhile True:\n    if (n := int(input()) == -9999: break\n    set1.add(n)\n\nprint(f\"Length: {len(set1)}\")\nprint(f\"Max: {max(set1)}\")\nprint(f\"Min: {min(set1)}\")\nprint(f\"Sum: {sum(set1)}\")\n",
       "status": "error",
       "note": "SyntaxError: invalid syntax"
      }
     ],
     "tests": [
      {
       "input": "34\n-23\n29\n7\n0\n-1\n-9999\n"
      },
      {
       "input": "5\n5\n5\n-9999\n"
      }
     ],
     "files": {}
    },
    {
     "id": "706",
     "title": "全字母句",
     "desc": [
      "第一行是句子數 n，接著有 n 行英文句子。",
      "一個句子用到全部 26 個英文字母就是全字母句：是就輸出 True，不是就輸出 False。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "n = int(input())\nfor i in range(n):\n    words = input()\n    count = len(set(words.lower()))\n    if count >= 26:\n        print('True')\n    else:\n        print('False')\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "n = int(input())\nfor i in range(n):\n    count = len( set( input().lower() ) )\n    print('True') if count >= 26 else print('False')\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "n = int(input())\nfor i in range(n):\n    ws = input()\n    if len(set(ws.lower())) >= 26:\n        print(True)\n    else:\n        print(False)\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "3\nThe quick brown fox jumps over the lazy dog\nLearning Python is funny\nPack my box with five dozen liquor jugs\n"
      }
     ],
     "files": {}
    },
    {
     "id": "708",
     "title": "詞典合併",
     "desc": [
      "分兩次輸入 Key 與 Value 建立兩個字典，Key 輸入 end 表示該字典結束。",
      "把第二個字典併入第一個，依 Key 由小到大印出每一組 Key: Value。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "d1 = {}\nd2 = {}\n\nprint('Create dict1:')\nwhile True:\n    k = input(\"Key: \")\n    if k == \"end\":\n        break\n    v = input(\"Value: \")\n    d1[k] = v\n\nprint('Create dict2:')\nwhile True:\n    k = input(\"Key: \")\n    if k == \"end\":\n        break\n    v = input(\"Value: \")\n    d2[k] = v\n\n\nd1.update(d2)\n\nfor k,v in sorted(d1.items()):\n    print(f\"{k}: {v}\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "dict1 = {}\ndict2 = {}\nprint('Create dict1:')\nwhile True:\n    if (n1 := input(\"Key: \")) == \"end\": break\n    if (n2 := input(\"Value: \")) == \"end\": break\n    dict1[n1] = n2\nprint('Create dict2:')\nwhile True:\n    if (n1 := input(\"Key: \")) == \"end\": break\n    if (n2 := input(\"Value: \")) == \"end\": break\n    dict2[n1] = n2\ndict1.update(dict2)\nfor k in sorted(dict1.keys()):\n    print(f\"{k}: {dict1[k]}\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "d1 = {}\nd2 = {}\n\nprint('Create dict1:')\nwhile True:\n    k = input(\"Key: \")\n    if k == \"end\":\n        break\n    v = input(\"Value: \")\n    d1[k] = v\n\nprint('Create dict2:')\nwhile True:\n    k = input(\"Key: \")\n    if k == \"end\":\n        break\n    v = input(\"Value: \")\n    d2[k] = v\n\nd1.update(d2)\n\nfor k in sorted(d1.keys()):\n    print(f\"{k}: {d1[k]}\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "d = {}\nfor i in (1, 2):\n    print(f\"Create dict{i}:\")\n    k = iter(lambda: input(\"Key: \"), \"end\")\n    v = iter(lambda: input(\"Value: \"), \"end\")\n    d.update(zip(k, v))\n\nfor k, v in sorted(d.items()):\n    print(f\"{k}: {v}\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "a\napple\nb\nbanana\nd\ndurian\nend\nc\ncat\ne\nelephant\nend\n"
      },
      {
       "input": "x\n1\ny\n2\nend\nx\n9\nend\n"
      }
     ],
     "files": {}
    },
    {
     "id": "710",
     "title": "詞典搜尋",
     "desc": [
      "輸入多組 Key 與 Value 建立字典，Key 輸入 end 表示結束。",
      "再輸入要查的 Key：字典裡有就輸出 True，沒有就輸出 False。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "d = {}\nwhile True:\n    k = input(\"Key: \")\n    if k == \"end\":\n        break\n    v =input(\"Value: \")\n    d[k] = v\n\ns = input(\"Search key: \")\nif s in d.keys():\n    print(True)\nelse:\n    print(False)\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "d = {k: input(\"Value: \") for k in iter(lambda: input(\"Key: \"), \"end\")}\nprint(input(\"Search key: \") in d)\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "d = {}\nwhile True:\n    if (k := input(\"Key: \")) == \"end\": break\n    d[k] = input(\"Value: \")\ns = input(\"Search key: \")\nprint(s in d.keys())\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "123-4567-89\nJennifer\n987-6543-21\nTommy\n246-8246-82\nKay\nend\n246-8246-82\n"
      },
      {
       "input": "a\n1\nend\nb\n"
      }
     ],
     "files": {}
    }
   ]
  },
  {
   "id": 8,
   "name": "第8類：字串(String)的運作",
   "problems": [
    {
     "id": "802",
     "title": "字元對應",
     "desc": [
      "讀入一個字串。",
      "逐字印出每個字元的 ASCII 碼，最後輸出所有 ASCII 碼的總和。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "# ord('K') = 75\nascii_sum = 0\nwords = input()\nfor i in words:\n    ascii_code = ord(i)\n    ascii_sum += ascii_code\n    print(f\"ASCII code for '{i}' is {ascii_code}\")\n\nprint(ascii_sum)\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "Kelvin\n"
      },
      {
       "input": "Hi!\n"
      }
     ],
     "files": {}
    },
    {
     "id": "804",
     "title": "大寫轉換",
     "desc": [
      "讀入一行英文。",
      "第一列輸出全部轉成大寫的結果，第二列輸出每個單字首字母大寫的結果。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "n = input()\nprint(n.upper())\nprint(n.title())\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "learning python is funny\n"
      },
      {
       "input": "hello WORLD\n"
      }
     ],
     "files": {}
    },
    {
     "id": "806",
     "title": "字元次數計算",
     "desc": [
      "讀入一個字串 s 與一個字元 c。",
      "寫函式 compute(s, c) 計算 c 在 s 中出現幾次並輸出。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "s = input()\nc = input()\n\ndef compute(s, c):\n    count = 0\n    for char in s:\n        if char == c:\n            count += 1\n    return count\n\nprint(f\"{c} occurs {compute(s, c)} time(s)\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "Our country is beautiful\nu\n"
      },
      {
       "input": "banana\na\n"
      },
      {
       "input": "abc\nz\n"
      }
     ],
     "files": {}
    },
    {
     "id": "808",
     "title": "社會安全碼",
     "desc": [
      "讀入一個字串，檢查是不是合法的社會安全碼。",
      "格式是 ddd-dd-dddd（d 是數字）：合法輸出 Valid SSN，否則輸出 Invalid SSN。"
     ],
     "ref": 1,
     "solutions": [
      {
       "code": "ssn = input()\nparts = ssn.split('-')\nif len(parts) != 3:\n    print(\"Invalid SSN\")\nif len(parts[0]) != 3 or len(parts[1]) != 2 or len(parts[2]) != 4:\n    print(\"Invalid SSN\")\nif not (parts[0].isdigit() and parts[1].isdigit() and parts[2].isdigit()):\n    print(\"Invalid SSN\")\nelse:\n    print(\"Valid SSN\")\n",
       "status": "differs",
       "note": "測資 2"
      },
      {
       "code": "import re\nssn = input()\n# pattern = r'^\\d{3}-\\d{2}-\\d{4}$'\npattern = r'^\\d\\d\\d-\\d\\d-\\d\\d\\d\\d$'\nif re.match(pattern, ssn):\n    print(\"Valid SSN\")\nelse:\n    print(\"Invalid SSN\")\n\"\"\"\n說明: pattern = r''正規表達式模式，^表示字串開始，$表示字串結束\n\\d表示數字，{n}表示前一個元素出現n次，-表示字元'-'\n\"\"\"\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "329-48-2938\n"
      },
      {
       "input": "129-3-2212\n"
      },
      {
       "input": "12-345-6789\n"
      },
      {
       "input": "abc-de-fghi\n"
      }
     ],
     "files": {}
    },
    {
     "id": "810",
     "title": "最大值與最小值之差",
     "desc": [
      "第一行是筆數 k，接著有 k 行，每行是用空白分隔的幾個數字。",
      "對每一行輸出最大值減最小值，取到小數第 2 位。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "k = int(input())\nfor _ in range(k):\n    n = input().split()\n    n = [float(i) for i in n]\n    diff = max(n) - min(n)\n    print(f\"{diff:.2f}\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "k = int(input())\nfor _ in range(k):\n    n = list(map(float, input().split()))\n    # map: 將輸入的字串依空白分隔後，逐一轉換成float型態\n    diff = max(n) - min(n)\n    print(f\"{diff:.2f}\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "4\n94 52.9 3.14 77 46\n-2 0 1000.34 -14.4\n1.2 2.3 3.4 4.5\n5 5\n"
      },
      {
       "input": "1\n3 9\n"
      }
     ],
     "files": {}
    }
   ]
  },
  {
   "id": 9,
   "name": "第9類：檔案與異常處理",
   "problems": [
    {
     "id": "902",
     "title": "資料加總",
     "desc": [
      "讀取 read.txt，內容是用空白分隔的數字。",
      "輸出所有數字的總和。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "with open(\"read.txt\", \"r\") as f:\n    c = f.read()\n    n = c.split()\n    total = 0\n    for i in n:\n        total += int(i)\n    print(total)\n\"\"\"\n說明: 讀取read.txt的內容並將這些數字加總後輸出\n.split(): 以空白分隔字串並回傳列表\n\"\"\"\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "f = open(\"read.txt\", \"r\")\nc = f.read()\nprint(sum([ int(i) for i in c.split()]))\n# f.close()\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "\n"
      },
      {
       "input": "",
       "files": {
        "read.txt": "1 2 3\n4 5 6\n"
       }
      }
     ],
     "files": {
      "read.txt": "11 22 33 22 33 44 33 44 55 44 55 66 55 66 77"
     }
    },
    {
     "id": "904",
     "title": "資料計算",
     "desc": [
      "讀取 read.txt，每一列是名字、身高、體重，用空白分隔。",
      "先逐列印出檔案內容，再輸出平均身高、平均體重、最高的人與最重的人，數字取到小數第 2 位。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "h, w = {}, {}\nwith open(\"read.txt\") as f:\n    for l in f:\n        print(l)\n        i, j, k = l.split()\n        h[i] = float(j)\n        w[i] = float(k)\n\ntallest = max(h, key=h.get)\nheaviest = max(w, key=w.get)\n\nprint(f\"Average height: {sum(h.values()) / len(h):.2f}\")\nprint(f\"Average weight: {sum(w.values()) / len(w):.2f}\")\nprint(f\"The tallest is {tallest} with {h[tallest]:.2f}cm\")\nprint(f\"The heaviest is {heaviest} with {w[heaviest]:.2f}kg\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "data = []\nwith open(\"read.txt\",\"r\") as f:\n   for l in f:\n       print(l)\n       data.append(l.split())\n\nh, w = {}, {}\nfor n, j, k in data:\n    h[n] = float(j)\n    w[n] = float(k)\n\ntallest = max(h, key=h.get)\nheaviest = max(w, key=w.get)\n\nprint(f\"Average height: {sum(h.values()) / len(h):.2f}\")\nprint(f\"Average weight: {sum(w.values()) / len(w):.2f}\")\nprint(f\"The tallest is {tallest} with {h[tallest]:.2f}cm\")\nprint(f\"The heaviest is {heaviest} with {w[heaviest]:.2f}kg\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "data = []\nwith open(\"read.txt\",\"r\") as f:\n      lines = f.readlines()\n      print(\"\\n\".join(lines))\n      for l in lines:\n         name, h, w = l.split()\n         data.append([name, float(h), float(w)])\n\ntotal_h = sum( d[1] for d in data)\ntotal_w = sum( d[2] for d in data)\ntallest = max(data, key=lambda x: x[1])\nheaviest = max(data, key=lambda x: x[2])\nprint(f\"Average height: {total_h/len(data):.2f}\")\nprint(f\"Average weight: {total_w/len(data):.2f}\")\nprint(f\"The tallest is {tallest[0]} with {tallest[1]:.2f}cm\")\nprint(f\"The heaviest is {heaviest[0]} with {heaviest[2]:.2f}kg\")\n\"\"\"\n說明:\nsum([d[1] for d in data]): 計算data中所有第二個元素的總和\nmax(data, key=lambda x: x[1]): 找出data中第二個元素最大的子列表\nmax的key參數指定一個函式，此處使用lambda匿名函式，表示以子列表的第二個元素作為比較依據\n\"\"\"\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "data = []\nwith open(\"read.txt\",\"r\") as f:\n   for line in f:\n       print(line)\n       data.append(line.split())\n\nn = [data[n][0] for n in range(3)]\nh = [eval(data[i][1]) for i in range(3)]\nw = [eval(data[i][2]) for i in range(3)]\ntallest = n[h.index(max(h))]\nheaviest = n[w.index(max(w))]\nprint(f'Average height: {sum(h) / 3:.2f}')\nprint(f'Average weight: {sum(w) / 3:.2f}')\nprint(f'The tallest is {tallest} with {max(h):.2f}cm')\nprint(f'The heaviest is {heaviest} with {max(w):.2f}kg')\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "\n"
      },
      {
       "input": "",
       "files": {
        "read.txt": "Amy 160.5 48\nBob 181 90.2\nCindy 158 52"
       }
      }
     ],
     "files": {
      "read.txt": "Ben 175 65\nCathy 155 55\nTony 172 75"
     }
    },
    {
     "id": "906",
     "title": "字串資料取代",
     "desc": [
      "依序輸入檔名 data.txt、字串 s1、字串 s2。",
      "先印出檔案原本的內容，再印出把 s1 全部換成 s2 之後的內容。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "f = input()\ns1= input()\ns2 = input()\nwith open(f, \"r\") as f:\n    c = f.read()\n    print(\"=== Before the replacement\")\n    print(c)\n\n    print(\"=== After the replacement\")\n    res = c.replace(s1, s2)\n    print(res)\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "data.txt\npen\nsneakers\n"
      },
      {
       "input": "data.txt\nshoes\nboots\n"
      },
      {
       "input": "data.txt\ns\nS\n"
      }
     ],
     "files": {
      "data.txt": "watch shoes skirt\npen trunks pants"
     }
    },
    {
     "id": "908",
     "title": "單字次數計算",
     "desc": [
      "依序輸入檔名 read.txt 與一個次數 n。",
      "單字以空白分隔。輸出檔案中剛好出現 n 次的單字，並依字母順序排序。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "f, n = input(), int(input())\nwith open(f) as f:\n    ws = f.read().split()\n\nfor r in sorted(w for w in set(ws) if ws.count(w) == n):\n    print(r)\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "f = input()\nn = int(input())\nwith open(f, \"r\") as f:\n    content = f.read()\n    words = content.split()\n    wc = {w: words.count(w) for w in words}\n    res = [w for w, c in wc.items() if c == n]\n    res.sort(key=lambda x: x.lower())\n    for word in res:\n        print(word)\n",
       "status": "differs",
       "note": "測資 3"
      },
      {
       "code": "f = input()\nn = int(input())\nwith open(f, \"r\") as f:\n    content = f.read()\n    words = content.split()\n    wc = { w:words.count(w) for w in words}\n    res = [k for k in sorted(wc.keys()) if wc[k] == n]\n    for r in res:\n        print(r)\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "read.txt\n3\n"
      },
      {
       "input": "read.txt\n2\n"
      },
      {
       "input": "read.txt\n1\n"
      }
     ],
     "files": {
      "read.txt": "Python is a programming language. Programming is fun and learning a language is a good start. programming takes practice and programming rewards patience."
     }
    },
    {
     "id": "910",
     "title": "學生基本資料",
     "desc": [
      "讀取 read.dat（UTF-8）。第一列是欄位名稱，之後每列是一位學生。",
      "先逐列印出檔案內容，再依「性別」欄（1 是男、0 是女）輸出男生與女生人數。"
     ],
     "ref": 0,
     "solutions": [
      {
       "code": "t, m = 0, 0\nwith open('read.dat', 'r') as f:\n    for l in f:\n        print(l)\n        if l.split()[0].isdigit(): #判斷[[0],_,_,_]是否為數字，才進行計算\n            t += 1\n            m += int(l.split()[2])\n\nprint(f\"Number of males: {m}\")\nprint(f\"Number of females: {t-m}\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "f_name = \"read.dat\"\nmale_count = 0\nfemale_count = 0\nwith open(f_name, \"r\", encoding=\"utf-8\") as f:\n    c = f.readlines()\n    print(\"\\n\".join(c).strip())\n    for line in c:\n        if line.split()[2] == '1':\n            male_count += 1\n        elif line.split()[2] == '0':\n            female_count += 1\n\n    print(f\"Number of males: {male_count}\")\n    print(f\"Number of females: {female_count}\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "f_name = \"read.dat\"\nwith open(f_name, \"r\", encoding=\"utf-8\") as f:\n    lines = f.readlines()\n    print(\"\\n\".join(lines))\n    m = sum( 1 for line in lines if line.split()[2] == '1')\n    f = len(lines) - m - 1  # 減去標題列\n    print(f\"Number of males: {m}\")\n    print(f\"Number of females: {f}\")\n",
       "status": "ok",
       "note": ""
      },
      {
       "code": "data = []\nwith open(\"read.dat\", \"r\", encoding=\"utf-8\") as f:\n    for line in f:\n        print(line)\n        data.append(line.split())\n\n    m = sum( 1 for line in data[1:] if line[2] == '1')\n    f = len(data) - 1 - m  # 減去標題列\n    print(f\"Number of males: {m}\")\n    print(f\"Number of females: {f}\")\n",
       "status": "ok",
       "note": ""
      }
     ],
     "tests": [
      {
       "input": "\n"
      },
      {
       "input": "",
       "files": {
        "read.dat": "學號 姓名 性別 科系\n11 王大明 1 資工\n12 林小玉 0 資工\n13 吳小青 0 應英"
       }
      }
     ],
     "files": {
      "read.dat": "學號 姓名 性別 科系\n101 陳小華 0 餐旅管理\n202 李小安 1 廣告\n303 張小威 1 英文\n404 羅小美 0 法文\n505 陳小凱 1 日文"
     }
    }
   ]
  }
 ]
};
