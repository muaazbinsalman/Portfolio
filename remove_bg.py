from PIL import Image

def remove_white_bg(input_path, output_path, threshold=230):
    try:
        img = Image.open(input_path).convert("RGBA")
        datas = img.getdata()

        newData = []
        for item in datas:
            # If pixel is close to white, make it transparent
            if item[0] > threshold and item[1] > threshold and item[2] > threshold:
                newData.append((255, 255, 255, 0))
            else:
                newData.append(item)

        img.putdata(newData)
        img.save(output_path, "PNG")
        print("Successfully removed background!")
    except Exception as e:
        print(f"Error: {e}")

remove_white_bg(
    "C:\\Users\\Hp\\.gemini\\antigravity\\scratch\\portfolio\\public\\profile.jpg",
    "C:\\Users\\Hp\\.gemini\\antigravity\\scratch\\portfolio\\public\\profile-transparent.png"
)
