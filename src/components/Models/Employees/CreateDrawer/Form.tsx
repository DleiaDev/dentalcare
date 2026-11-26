import { type Ref, useImperativeHandle, useRef } from "react";
import Progress from "./Progress";
import { getClinic } from "@/lib/clinic_dev";
import Step1, { Data as Step1Data } from "./Step1";
import Step2, { Data as Step2Data } from "./Step2";
import Step3, { Data as Step3Data } from "./Step3";
import Step4, { Data as Step4Data } from "./Step4";

type Step = 1 | 2 | 3 | 4;

type Data = {
  step1?: Step1Data;
  step2?: Step2Data;
  step3?: Step3Data;
  step4?: Step4Data;
};

export type StepHandle<T> = {
  getValues: () => T;
};

export type FormHandle = {
  /** Current values of the visible step, without validating them. */
  getValues: () => Data;
};

type Props = {
  ref?: Ref<FormHandle>;
  formId?: string;
  step: Step;
  data: Data;
  onStepFinish: (
    step: Step,
    data: Step1Data | Step2Data | Step3Data | Step4Data,
  ) => void;
};

export default function Create({
  ref,
  formId,
  step,
  data,
  onStepFinish,
}: Props) {
  const clinic = getClinic();
  const step1Ref = useRef<StepHandle<Step1Data>>(null);
  const step2Ref = useRef<StepHandle<Step2Data>>(null);
  const step3Ref = useRef<StepHandle<Step3Data>>(null);
  const step4Ref = useRef<StepHandle<Step4Data>>(null);

  useImperativeHandle(ref, () => ({
    getValues: () => {
      if (step === 1 && step1Ref.current)
        return { step1: step1Ref.current.getValues() };
      if (step === 2 && step2Ref.current)
        return { step2: step2Ref.current.getValues() };
      if (step === 3 && step3Ref.current)
        return { step3: step3Ref.current.getValues() };
      if (step === 4 && step4Ref.current)
        return { step4: step4Ref.current.getValues() };
      return {};
    },
  }));
  return (
    <div className="flex flex-col gap-14">
      <Progress step={step} />
      {step === 1 && (
        <Step1
          ref={step1Ref}
          formId={formId}
          data={data.step1}
          clinic={clinic}
          onFinish={(data) => onStepFinish(1, data)}
        />
      )}
      {step === 2 && (
        <Step2
          ref={step2Ref}
          formId={formId}
          data={data.step2}
          clinic={clinic}
          onFinish={(data) => onStepFinish(2, data)}
        />
      )}
      {step === 3 && (
        <Step3
          ref={step3Ref}
          formId={formId}
          data={data.step3}
          clinic={clinic}
          onFinish={(data) => onStepFinish(3, data)}
        />
      )}
      {step === 4 && (
        <Step4
          ref={step4Ref}
          formId={formId}
          data={data.step4}
          clinic={clinic}
          onFinish={(data) => onStepFinish(4, data)}
        />
      )}
    </div>
  );
}
