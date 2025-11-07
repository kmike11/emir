import { Box, Tab, Tabs } from "@mui/material";
import React, { useContext } from "react";
import { CustomTabPanel } from "../../components/common/Tab";
import { TabLabelDiv } from "./styles";
import { useNavigate } from "react-router-dom";
import { HubContext } from "./HubPage";

export interface HubTabProps {
  children: React.ReactNode[];
  names: string[];
  tabValue?: number | string | undefined;
}
export function HubTabs({ children, names }: HubTabProps) {
  const navigate = useNavigate();
  const hubContext = useContext(HubContext);
  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    hubContext?.handleTabIndexChange(newValue);
    navigate(`/hub/${newValue}`);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={hubContext?.value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          {names.map((name, index) => {
            return (
              <Tab key={index} label={<TabLabelDiv>{name}</TabLabelDiv>} />
            );
          })}
        </Tabs>
      </Box>
      {children.map((child, index) => {
        return (
          <CustomTabPanel
            key={index}
            value={hubContext?.value ?? 0}
            index={index}
          >
            {child}
          </CustomTabPanel>
        );
      })}
    </Box>
  );
}
