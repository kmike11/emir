import { Box, Tab, Tabs } from "@mui/material";
import React, { useState } from "react";
import { CustomTabPanel } from "../../components/common/Tab";
import { TabLabelDiv } from "./styles";
import { HubTabProps } from "../hub-page/HubTabs";

export function TeamPageTabs({ children, names }: HubTabProps) {
  const [value, setValue] = useState<number>(0);
  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons="auto"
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
          <CustomTabPanel key={index} value={value} index={index}>
            {child}
          </CustomTabPanel>
        );
      })}
    </Box>
  );
}
