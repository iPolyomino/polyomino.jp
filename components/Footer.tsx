import Box from "@mui/material/Box";
import Card from "@mui/material/Card";

const Footer = () => {
  return (
    <footer>
      <Card>
        <Box sx={{ p: 2, textAlign: "right" }}>
          &copy; {new Date().getFullYear()} Hagi
        </Box>
      </Card>
    </footer>
  );
};

export default Footer;
