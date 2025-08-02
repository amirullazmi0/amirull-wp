import { Box, Stack } from "@mui/material";
import { colorsPallete } from "./components/global/colors.-pallete";
import bgheaderPng from "@/assets/bg-header.png";
import profilePng from "@/assets/profile.jpeg";
import profileSPng from "@/assets/pp.png";
import Image from "next/image";
export default function Home() {
  return (
    <Stack
      sx={{
        position: "relative",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        padding: {
          md: 5,
          xs: 1,
        },
      }}
    >
      <Box
        sx={{
          zIndex: 0,
          bgcolor: "rgba(14, 111, 222, 1)",
          position: "absolute",
          padding: 2,
          display: {
            md: "block",
            xs: "none",
          },
          width: {
            md: "300px",
          },
          height: "calc(100vh - 40px)",
          left: "20px",
          borderRadius: 5,
        }}
      />
      <Stack
        sx={{
          zIndex: 2,
          width: {
            md: "80%",
            xs: "90%",
          },
          bgcolor: "white",
          borderRadius: 5,
          overflow: "hidden",
          boxShadow: "0px 0px 30px -5px rgba(0, 0, 0, 0.12)",
          border: "5px solid white",
        }}
      >
        <Box
          sx={{
            background: `url(${bgheaderPng.src})`,
            backgroundPosition: "center",
            height: "200px",
            width: "100%",
            marginBottom: "-120px",
          }}
        />
        <Stack
          sx={{
            padding: 2,
            alignItems: {
              md: "flex-start",
              xs: "center",
            },
          }}
        >
          <Box
            sx={{
              width: {
                md: "200px",
              },
              maxWidth: "200px",
              aspectRatio: "1/1",
              borderRadius: "100%",
              overflow: "hidden",
              bgcolor: "rgba(235, 224, 224, 1)",
              border: "5px solid white",
            }}
          >
            <Image
              alt="profile"
              src={profileSPng}
              width={200}
              style={{
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
              }}
            />
          </Box>
          <Stack
            sx={{
              padding: 4,
            }}
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. In quas
            tenetur vel eligendi provident aspernatur nisi ex voluptates
            necessitatibus dolores? Non commodi nostrum reiciendis officiis,
            laudantium eum molestiae labore eligendi.
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
}
