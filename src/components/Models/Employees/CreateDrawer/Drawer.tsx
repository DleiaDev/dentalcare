import { ComponentProps, useRef, useState } from "react";
import { createEmployee } from "@/actions/Employee";
import Button from "@/components/Button";
import Dialog, { type DialogRef } from "@/components/Dialog";
import DialogFooter from "@/components/DialogFooter";
import Form, { type FormHandle } from "./Form";

type FormProps = ComponentProps<typeof Form>;

export default function CreateDrawer({}) {
  const formId = "employee-create-form";

  const dialogRef = useRef<DialogRef>(null);
  const formRef = useRef<FormHandle>(null);
  // Set after a successful submit, so the form starts over on the next open
  const shouldResetRef = useRef(false);

  const [currentStep, setCurrentStep] = useState<FormProps["step"]>(1);
  const [data, setData] = useState<FormProps["data"]>({});
  const [isPending, setIsPending] = useState(false);

  function goForward() {
    if (currentStep < 4) setCurrentStep((currentStep + 1) as FormProps["step"]);
  }

  function goBackward() {
    if (currentStep <= 1) return;
    // Keep unsubmitted changes of the current step
    setData({ ...data, ...formRef.current?.getValues() });
    setCurrentStep((currentStep - 1) as FormProps["step"]);
  }

  function reset() {
    setCurrentStep(1);
    setData({});
  }

  function handleOpen() {
    if (!shouldResetRef.current) return;
    shouldResetRef.current = false;
    reset();
  }

  function finish(data: FormProps["data"]) {
    if (!data.step1 || !data.step2 || !data.step3 || !data.step4) return;
    setIsPending(true);
    createEmployee({
      ...data.step1,
      ...data.step2,
      ...data.step3,
      ...data.step4,
    })
      .then((response) => {
        console.log(response);
        shouldResetRef.current = true;
        dialogRef.current?.close();
      })
      .catch((error) => {
        console.log(error.message);
      })
      .finally(() => {
        setIsPending(false);
      });
  }

  const handleStepFinish: FormProps["onStepFinish"] = (step, stepData) => {
    const newData = { ...data, [`step${step}`]: stepData };
    setData(newData);
    if (currentStep < 4) goForward();
    else finish(newData);
  };

  return (
    <Dialog
      ref={dialogRef}
      desktopType="drawer"
      trigger={<Button>Add Doctor</Button>}
      title="Add new doctor staff"
      spinner={isPending}
      onOpen={handleOpen}
      content={
        <Form
          ref={formRef}
          formId={formId}
          step={currentStep}
          data={data}
          onStepFinish={handleStepFinish}
        />
      }
      footer={
        <DialogFooter
          formId={formId}
          nextButtonDisabled={isPending}
          nextButtonText={currentStep === 4 ? "Finish" : "Next"}
          backButtonDisabled={currentStep === 1}
          goBackward={goBackward}
        />
      }
    />
  );
}
