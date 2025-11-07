import React from "react";
import { Button } from "../../components/common/Button";
import { useState } from "react";
import { Drawer } from "@mui/material";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import { useNavigate } from "react-router";

type Anchor = "left";

export default function Sidebar(): JSX.Element {
  const navigate = useNavigate();

  function navigateToHubPage(index: number) {
    navigate(`/hub/${index}`);
  }

  const [state, setState] = useState({
    left: false,
  });

  const toggleDrawer =
    (anchor: Anchor, open: boolean) =>
    (event: React.KeyboardEvent | React.MouseEvent) => {
      if (
        event.type === "keydown" &&
        ((event as React.KeyboardEvent).key === "Tab" ||
          (event as React.KeyboardEvent).key === "Shift")
      ) {
        return;
      }
      setState({ ...state, [anchor]: open });
    };

  function createList(anchor: Anchor) {
    return (
      <Box
        sx={{ width: 250 }}
        role="presentation"
        onClick={toggleDrawer(anchor, false)}
        onKeyDown={toggleDrawer(anchor, false)}
      >
        <List>
          <ListItem
            key="Teams"
            disablePadding
            onClick={() => navigateToHubPage(0)}
          >
            <ListItemButton>
              <ListItemText primary="Teams" />
            </ListItemButton>
          </ListItem>
          <ListItem
            key="Mentors"
            disablePadding
            onClick={() => navigateToHubPage(1)}
          >
            <ListItemButton>
              <ListItemText primary="Mentors" />
            </ListItemButton>
          </ListItem>
          <ListItem
            key="Students"
            disablePadding
            onClick={() => navigateToHubPage(2)}
          >
            <ListItemButton>
              <ListItemText primary="Students" />
            </ListItemButton>
          </ListItem>
          <ListItem
            key="Profile page"
            disablePadding
            onClick={() => navigate(`/profile`)}
          >
            <ListItemButton>
              <ListItemText primary="Profile Settings" />
            </ListItemButton>
          </ListItem>
        </List>
        <Divider />
        <List>
          {["Statistics", "Scolarships", "Team Finder"].map((text) => (
            <ListItem key={text} disablePadding>
              <ListItemButton>
                <ListItemText primary={text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
    );
  }

  return (
    <div>
      {(["left"] as const).map((anchor) => (
        <React.Fragment key={anchor}>
          <Button
            style={{
              margin: "20% 0% 25% 0%",
              position: "fixed",
              zIndex: "9998",
              height: "65px",
              width: "50px",
              textAlign: "center",
              opacity: "50%",
              borderRadius: "150px",
              transform: "translateX(-30px)",
              fontWeight: "bold",
            }}
            onClick={toggleDrawer(anchor, true)}
          ></Button>
          <Drawer
            anchor={anchor}
            open={state[anchor]}
            onClose={toggleDrawer(anchor, false)}
            style={{ zIndex: "9999" }}
          >
            {createList(anchor)}
          </Drawer>
        </React.Fragment>
      ))}
    </div>
  );
}
