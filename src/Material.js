import * as React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Container from "@mui/material/Container";
import Switch from "@mui/material/Switch";
import Collapse from "@mui/material/Collapse";

const label = { slotProps: { input: { "aria-label": "Switch demo" } } };

export default function AccordionExpandIcon() {
    const [checked, setChecked] = React.useState(true);
  const id = React.useId();
  return (
    <Container maxWidth="md" style={{ marginTop: "200px" }}>
      <div>
        <Accordion>
          <AccordionSummary
            expandIcon={<ArrowDownwardIcon />}
            aria-controls={`${id}-panel1-content`}
            id={`${id}-panel1-header`}
          >
            <Typography component="span">Accordion 1</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse malesuada lacus ex, sit amet blandit leo lobortis
              eget.
            </Typography>
          </AccordionDetails>
        </Accordion>
        <Accordion>
          <AccordionSummary
            expandIcon={<ArrowDropDownIcon />}
            aria-controls={`${id}-panel2-content`}
            id={`${id}-panel2-header`}
          >
            <Typography component="span">Accordion 2</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography>
              <Switch {...label} value={checked} onChange={()=>{setChecked((prev)=>!prev);}}defaultChecked />
            </Typography>
          </AccordionDetails>
        </Accordion>
      </div>
      <Collapse in={checked} collapsedSize={40}>
        <div style={{ background: "orange", height: "400px" }}>
          <h1>Hello world </h1>
        </div>
      </Collapse>
    </Container>
  );
}
