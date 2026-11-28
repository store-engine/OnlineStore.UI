import React, { useState } from 'react';
import { Button, Form, Modal } from 'react-bootstrap';
import { btnCancel, btnCreate, modalBodyStyle, modalFooterStyle, modalHeadStyle } from '../MngStyle';
import useUpdateShop from './hooks/useUpdateShop';
import { useToast } from '../../../component/Notification/ToastContext';
import { ToastType } from '../../../component/Notification/ToastType';

interface EditShopModalProps {
    shopName: string;
    description: string;
    show: boolean;
    setShow: (show: boolean) => void;
}

const EditShopModal: React.FC<EditShopModalProps> = (props) => {
    const { showToast } = useToast();
    const [shopDescription, setShopDescription] = useState(props.description);

    const [updateShop] = useUpdateShop(props.shopName, shopDescription);

    const handleSave = () => {
        // TODO: Implement save logic here
        console.log('Saving shop:', props.shopName, shopDescription);
        updateShop()
            .then((data) => {
                if (data) {
                    showToast({
                        message: `Shop '${props.shopName}' updated successfully.`,
                        header: 'Shop updated',
                        type: ToastType.SUCCESS
                    });
                }
            })
            .catch(() => {
                showToast({
                    message: `Failed to update shop '${props.shopName}'.`,
                    header: 'Shop update failed',
                    type: ToastType.ERROR
                });
            });

            handleClose();
    };

    const handleClose = () => props.setShow(false);

    return (
        <Modal show={props.show} 
        onHide={handleClose}
        >
      <Modal.Header closeButton style={modalHeadStyle}>
        <Modal.Title>Edit shop - {props.shopName}</Modal.Title>
      </Modal.Header>
      <Modal.Body style={modalBodyStyle}>
        <Form>
          <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
            <Form.Label>Description</Form.Label>
            <Form.Control
              type="text"
              placeholder="Description"
              autoFocus
              name="description"
              value={shopDescription}
              onChange={(event) => {
                setShopDescription(event.target.value);
                // setUserEmail(event.target.value);
              }}
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer style={modalFooterStyle}>
        <Button variant="secondary" 
        onClick={handleClose} 
        style={btnCancel}>
          Cancel
        </Button>
        <Button
        //   disabled={!validate()}
          variant="primary"
          type="submit"
          onClick={handleSave}
          style={btnCreate}
        >
          Save
        </Button>
      </Modal.Footer>
    </Modal>
    );
};

export default EditShopModal;