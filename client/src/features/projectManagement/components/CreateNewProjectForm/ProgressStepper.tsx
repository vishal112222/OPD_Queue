import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import styles from '../../ProjectManagement.module.css';

const steps = [
  'Project description',
  'Client details',
  'Assessed entity details',
  'Audit team details',
  'Scoping questionnaire'
];

interface ProgressStepperProps {
  activeStep: number;
}

export default function ProgressStepper({ activeStep }: ProgressStepperProps) {
  return (
    <Box className={styles.stepperContainer} sx={{ width: '100%' }} >
    <Stepper className={styles.activeStep} activeStep={activeStep} alternativeLabel>
        {steps.map((label) => (
            <Step key={label} >
                <StepLabel>{label}</StepLabel>
            </Step>
        ))}
    </Stepper>
</Box>

  );
}