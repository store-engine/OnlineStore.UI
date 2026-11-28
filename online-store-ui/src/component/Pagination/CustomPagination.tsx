import React from "react";
import { Button, ButtonGroup } from "react-bootstrap";
import { btnActive, btnInActive } from "../../pages/Management/MngStyle";
import { ArrowLeft, ArrowRight } from "react-bootstrap-icons";

interface CustomPaginationProps {
  currentPage: number;
  pageSize: number;
  totalCount: number;
  onPageChange: (page: number) => void;
}

const CustomPagination: React.FC<CustomPaginationProps> = ({
  currentPage,
  pageSize,
  totalCount,
  onPageChange,
}) => {
  const getTotalPages = () => {
    return Math.ceil(totalCount / pageSize);
  };

  const getPagination = () => {
    const paginationItems = [];
    for (let number = 1; number <= getTotalPages(); number++) {
      paginationItems.push(
        <Button
          key={number}
          style={number === currentPage ? btnActive : btnInActive}
          onClick={() => onPageChange(number)}
        >
          {number}
        </Button>
      );
    }
    return paginationItems;
  };

  const handleNext = () => {
    if (currentPage < getTotalPages()) {
      onPageChange(currentPage + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  return (
    <ButtonGroup aria-label="Basic example">
      {/* {currentPage <= 1 ? (
        <></>
      ) : (
        <Button style={btnInActive} onClick={() => handlePrev()}>
          <ArrowLeft />
        </Button>
      )} */}
      <Button
        style={currentPage <= 1 ? btnActive : btnInActive}
        onClick={() => handlePrev()}
      >
        <ArrowLeft />
      </Button>
      {getPagination()}
      {/* {currentPage !== getTotalPages() ? (
        <Button style={btnInActive} onClick={() => handleNext()}>
          <ArrowRight />
        </Button>
      ) : (
        <></>
      )} */}
      <Button
        style={currentPage === getTotalPages() ? btnActive : btnInActive}
        onClick={() => handleNext()}
      >
        <ArrowRight />
      </Button>
    </ButtonGroup>
  );
};

export default CustomPagination;
